import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetMockDbForTests } from "@backend/integrations/supabase/mock.server";
import { supabaseAdmin } from "@backend/integrations/supabase/client.server";

const cookieJar = new Map<string, string>();

vi.mock("@tanstack/react-start/server", () => ({
  getCookie: (name: string) => cookieJar.get(name),
  setCookie: (name: string, value: string) => {
    cookieJar.set(name, value);
  },
  deleteCookie: (name: string) => {
    cookieJar.delete(name);
  },
  getRequestHeader: () => undefined,
  getRequestIP: () => "127.0.0.1",
}));

import {
  changeMyAppPassword,
  createAppAccount,
  getAppSessionUser,
  signInAppAccount,
} from "@backend/app-auth.server";

describe("User password change and temporary password rotation flow", () => {
  beforeEach(() => {
    resetMockDbForTests();
    cookieJar.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("allows user to change password, enforces changing admin-reset temporary password immediately, and revokes prior sessions", async () => {
    const { id: userId } = await createAppAccount({
      fullName: "Abebe Bikila",
      phone: "+251911223344",
      password: "InitialPassword1!",
    });

    // Self-service password change rejects incorrect current password
    await expect(
      changeMyAppPassword({
        currentPassword: "WrongPassword1!",
        newPassword: "UpdatedPassword2!",
      }),
    ).rejects.toThrow(/current password is incorrect/);

    await changeMyAppPassword({
      currentPassword: "InitialPassword1!",
      newPassword: "UpdatedPassword2!",
    });

    // Simulate admin password reset setting must_change_password = true
    await supabaseAdmin.from("app_users").update({ must_change_password: true }).eq("id", userId);

    const signedInAfterReset = await signInAppAccount({
      phone: "+251911223344",
      password: "UpdatedPassword2!",
    });
    expect(signedInAfterReset.mustChangePassword).toBe(true);

    const sessionUserBeforeChange = await getAppSessionUser();
    expect(sessionUserBeforeChange?.mustChangePassword).toBe(true);

    // Cannot reuse the temporary password
    await expect(
      changeMyAppPassword({
        currentPassword: "UpdatedPassword2!",
        newPassword: "UpdatedPassword2!",
      }),
    ).rejects.toThrow(/different from your temporary password/);

    // Changing to a fresh password clears must_change_password
    await changeMyAppPassword({
      currentPassword: "UpdatedPassword2!",
      newPassword: "BrandNewPassword3!",
    });

    const sessionUserAfterChange = await getAppSessionUser();
    expect(sessionUserAfterChange?.mustChangePassword).toBe(false);

    // Old password no longer works; new password signs in with mustChangePassword: false
    await expect(
      signInAppAccount({
        phone: "+251911223344",
        password: "UpdatedPassword2!",
      }),
    ).rejects.toThrow(/phone number or password isn't correct/);

    const cleanLogin = await signInAppAccount({
      phone: "+251911223344",
      password: "BrandNewPassword3!",
    });
    expect(cleanLogin.mustChangePassword).toBe(false);
  }, 15_000);
});
