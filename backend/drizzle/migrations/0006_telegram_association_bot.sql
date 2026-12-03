CREATE TABLE public.semesters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  contribution_amount_etb numeric(10, 2) NOT NULL CHECK (contribution_amount_etb > 0),
  payment_instructions text NOT NULL,
  payment_account_info text NOT NULL,
  reminder_frequency_hours integer NOT NULL DEFAULT 72 CHECK (reminder_frequency_hours >= 1 AND reminder_frequency_hours <= 720),
  reminders_enabled boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT semesters_valid_dates CHECK (end_date >= start_date)
);

CREATE INDEX semesters_dates_idx ON public.semesters(start_date, end_date);
ALTER TABLE public.semesters ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.semesters FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.semesters TO service_role;

CREATE TABLE public.telegram_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telegram_user_id text NOT NULL UNIQUE,
  telegram_chat_id text NOT NULL,
  telegram_username text,
  first_name text,
  last_name text,
  profile_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_active boolean NOT NULL DEFAULT true,
  bot_blocked boolean NOT NULL DEFAULT false,
  last_interaction_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX telegram_subscribers_profile_id_uidx
  ON public.telegram_subscribers(profile_id)
  WHERE profile_id IS NOT NULL;
CREATE INDEX telegram_subscribers_active_idx
  ON public.telegram_subscribers(is_active, bot_blocked);
ALTER TABLE public.telegram_subscribers ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_subscribers FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_subscribers TO service_role;

CREATE TABLE public.telegram_link_tokens (
  token_hash text PRIMARY KEY,
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX telegram_link_tokens_profile_idx ON public.telegram_link_tokens(profile_id);
CREATE INDEX telegram_link_tokens_expires_idx ON public.telegram_link_tokens(expires_at);
ALTER TABLE public.telegram_link_tokens ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_link_tokens FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_link_tokens TO service_role;

CREATE TABLE public.payment_declarations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  semester_id uuid NOT NULL REFERENCES public.semesters(id) ON DELETE CASCADE,
  subscriber_id uuid NOT NULL REFERENCES public.telegram_subscribers(id) ON DELETE CASCADE,
  profile_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  status text NOT NULL CHECK (status IN ('UNPAID', 'PENDING_VERIFICATION', 'PAID', 'REJECTED')),
  amount_etb numeric(10, 2) NOT NULL CHECK (amount_etb > 0),
  declared_at timestamptz,
  verified_at timestamptz,
  verified_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  verification_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT payment_declarations_semester_subscriber_uidx UNIQUE (semester_id, subscriber_id)
);

CREATE INDEX payment_declarations_semester_status_idx
  ON public.payment_declarations(semester_id, status);
CREATE INDEX payment_declarations_subscriber_idx
  ON public.payment_declarations(subscriber_id);
ALTER TABLE public.payment_declarations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.payment_declarations FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.payment_declarations TO service_role;

CREATE TABLE public.payment_verification_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  declaration_id uuid NOT NULL REFERENCES public.payment_declarations(id) ON DELETE CASCADE,
  semester_id uuid NOT NULL REFERENCES public.semesters(id) ON DELETE CASCADE,
  subscriber_id uuid NOT NULL REFERENCES public.telegram_subscribers(id) ON DELETE CASCADE,
  actor_profile_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  previous_status text NOT NULL CHECK (previous_status IN ('UNPAID', 'PENDING_VERIFICATION', 'PAID', 'REJECTED')),
  new_status text NOT NULL CHECK (new_status IN ('UNPAID', 'PENDING_VERIFICATION', 'PAID', 'REJECTED')),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX payment_verification_logs_declaration_idx
  ON public.payment_verification_logs(declaration_id, created_at DESC);
ALTER TABLE public.payment_verification_logs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.payment_verification_logs FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.payment_verification_logs TO service_role;

CREATE TABLE public.telegram_reminder_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  semester_id uuid NOT NULL REFERENCES public.semesters(id) ON DELETE CASCADE,
  subscriber_id uuid NOT NULL REFERENCES public.telegram_subscribers(id) ON DELETE CASCADE,
  status text NOT NULL CHECK (status IN ('SENT', 'FAILED', 'BLOCKED')),
  telegram_message_id text,
  error_message text,
  sent_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX telegram_reminder_deliveries_lookup_idx
  ON public.telegram_reminder_deliveries(semester_id, subscriber_id, sent_at DESC);
ALTER TABLE public.telegram_reminder_deliveries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_reminder_deliveries FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_reminder_deliveries TO service_role;

CREATE TABLE public.telegram_notification_outbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_key text NOT NULL UNIQUE,
  event_type text NOT NULL CHECK (event_type IN ('post_published')),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED')),
  attempt_count integer NOT NULL DEFAULT 0,
  max_attempts integer NOT NULL DEFAULT 5,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  last_error text,
  processed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX telegram_notification_outbox_pending_idx
  ON public.telegram_notification_outbox(status, next_attempt_at);
ALTER TABLE public.telegram_notification_outbox ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_notification_outbox FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_notification_outbox TO service_role;

CREATE TABLE public.telegram_post_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  outbox_id uuid NOT NULL REFERENCES public.telegram_notification_outbox(id) ON DELETE CASCADE,
  post_id uuid NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  subscriber_id uuid NOT NULL REFERENCES public.telegram_subscribers(id) ON DELETE CASCADE,
  status text NOT NULL CHECK (status IN ('SENT', 'FAILED', 'BLOCKED')),
  telegram_message_id text,
  error_message text,
  sent_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT telegram_post_deliveries_outbox_subscriber_uidx UNIQUE (outbox_id, subscriber_id)
);

CREATE INDEX telegram_post_deliveries_post_idx
  ON public.telegram_post_deliveries(post_id, status);
ALTER TABLE public.telegram_post_deliveries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_post_deliveries FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_post_deliveries TO service_role;

CREATE TABLE public.telegram_webhook_events (
  update_id text PRIMARY KEY,
  event_type text NOT NULL,
  telegram_user_id text,
  received_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX telegram_webhook_events_received_idx
  ON public.telegram_webhook_events(received_at DESC);
ALTER TABLE public.telegram_webhook_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.telegram_webhook_events FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.telegram_webhook_events TO service_role;
