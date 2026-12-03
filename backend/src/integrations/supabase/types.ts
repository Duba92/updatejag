export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  public: {
    Tables: {
      app_auth_rate_limits: {
        Row: {
          attempt_count: number;
          key_hash: string;
          window_started_at: string;
        };
        Insert: {
          attempt_count: number;
          key_hash: string;
          window_started_at: string;
        };
        Update: {
          attempt_count?: number;
          key_hash?: string;
          window_started_at?: string;
        };
        Relationships: [];
      };
      app_sessions: {
        Row: {
          created_at: string;
          expires_at: string;
          token_hash: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          expires_at: string;
          token_hash: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          expires_at?: string;
          token_hash?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "app_sessions_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "app_users";
            referencedColumns: ["id"];
          },
        ];
      };
      app_users: {
        Row: {
          created_at: string;
          id: string;
          must_change_password: boolean;
          password_hash: string | null;
          phone: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          must_change_password?: boolean;
          password_hash?: string | null;
          phone?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          must_change_password?: boolean;
          password_hash?: string | null;
          phone?: string | null;
        };
        Relationships: [];
      };
      bookmarks: {
        Row: {
          created_at: string;
          post_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          post_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          post_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookmarks_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookmarks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      comments: {
        Row: {
          author_id: string;
          body: string;
          created_at: string;
          id: string;
          parent_id: string | null;
          post_id: string;
        };
        Insert: {
          author_id: string;
          body: string;
          created_at?: string;
          id?: string;
          parent_id?: string | null;
          post_id: string;
        };
        Update: {
          author_id?: string;
          body?: string;
          created_at?: string;
          id?: string;
          parent_id?: string | null;
          post_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "comments_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "comments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "comments_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
        ];
      };
      follows: {
        Row: {
          created_at: string;
          follower_id: string;
          following_id: string;
        };
        Insert: {
          created_at?: string;
          follower_id: string;
          following_id: string;
        };
        Update: {
          created_at?: string;
          follower_id?: string;
          following_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "follows_follower_id_fkey";
            columns: ["follower_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "follows_following_id_fkey";
            columns: ["following_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      likes: {
        Row: {
          created_at: string;
          post_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          post_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          post_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "likes_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "likes_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          actor_id: string | null;
          created_at: string;
          id: string;
          post_id: string | null;
          read: boolean;
          type: string;
          user_id: string;
        };
        Insert: {
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          post_id?: string | null;
          read?: boolean;
          type: string;
          user_id: string;
        };
        Update: {
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          post_id?: string | null;
          read?: boolean;
          type?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_actor_id_fkey";
            columns: ["actor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notifications_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      payment_declarations: {
        Row: {
          amount_etb: number;
          created_at: string;
          declared_at: string | null;
          id: string;
          profile_id: string | null;
          semester_id: string;
          status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          subscriber_id: string;
          updated_at: string;
          verification_note: string | null;
          verified_at: string | null;
          verified_by: string | null;
        };
        Insert: {
          amount_etb: number;
          created_at?: string;
          declared_at?: string | null;
          id?: string;
          profile_id?: string | null;
          semester_id: string;
          status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          subscriber_id: string;
          updated_at?: string;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
        };
        Update: {
          amount_etb?: number;
          created_at?: string;
          declared_at?: string | null;
          id?: string;
          profile_id?: string | null;
          semester_id?: string;
          status?: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          subscriber_id?: string;
          updated_at?: string;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "payment_declarations_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payment_declarations_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payment_declarations_subscriber_id_fkey";
            columns: ["subscriber_id"];
            isOneToOne: false;
            referencedRelation: "telegram_subscribers";
            referencedColumns: ["id"];
          },
        ];
      };
      payment_verification_logs: {
        Row: {
          actor_profile_id: string | null;
          created_at: string;
          declaration_id: string;
          id: string;
          new_status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          note: string | null;
          previous_status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          semester_id: string;
          subscriber_id: string;
        };
        Insert: {
          actor_profile_id?: string | null;
          created_at?: string;
          declaration_id: string;
          id?: string;
          new_status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          note?: string | null;
          previous_status: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          semester_id: string;
          subscriber_id: string;
        };
        Update: {
          actor_profile_id?: string | null;
          created_at?: string;
          declaration_id?: string;
          id?: string;
          new_status?: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          note?: string | null;
          previous_status?: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
          semester_id?: string;
          subscriber_id?: string;
        };
        Relationships: [];
      };
      post_media: {
        Row: {
          caption: string | null;
          created_at: string;
          id: string;
          kind: string;
          owner_id: string | null;
          path: string | null;
          position: number;
          post_id: string;
          url: string;
        };
        Insert: {
          caption?: string | null;
          created_at?: string;
          id?: string;
          kind: string;
          owner_id?: string | null;
          path?: string | null;
          position?: number;
          post_id: string;
          url: string;
        };
        Update: {
          caption?: string | null;
          created_at?: string;
          id?: string;
          kind?: string;
          owner_id?: string | null;
          path?: string | null;
          position?: number;
          post_id?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "post_media_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
        ];
      };
      posts: {
        Row: {
          audio_title: string | null;
          author_id: string | null;
          body: string;
          category: string;
          created_at: string;
          featured: boolean;
          id: string;
          is_sample: boolean;
          sample_author: string | null;
          status: string;
          tags: string[];
          title: string;
          updated_at: string;
          view_count: number;
          youtube_id: string | null;
          youtube_url: string | null;
        };
        Insert: {
          audio_title?: string | null;
          author_id?: string | null;
          body?: string;
          category?: string;
          created_at?: string;
          featured?: boolean;
          id?: string;
          is_sample?: boolean;
          sample_author?: string | null;
          status?: string;
          tags?: string[];
          title: string;
          updated_at?: string;
          view_count?: number;
          youtube_id?: string | null;
          youtube_url?: string | null;
        };
        Update: {
          audio_title?: string | null;
          author_id?: string | null;
          body?: string;
          category?: string;
          created_at?: string;
          featured?: boolean;
          id?: string;
          is_sample?: boolean;
          sample_author?: string | null;
          status?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
          view_count?: number;
          youtube_id?: string | null;
          youtube_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          academic_year: string | null;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          department: string | null;
          full_name: string;
          id: string;
          interests: string[];
          onboarded: boolean;
          university: string | null;
        };
        Insert: {
          academic_year?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          department?: string | null;
          full_name?: string;
          id: string;
          interests?: string[];
          onboarded?: boolean;
          university?: string | null;
        };
        Update: {
          academic_year?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          department?: string | null;
          full_name?: string;
          id?: string;
          interests?: string[];
          onboarded?: boolean;
          university?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "app_users";
            referencedColumns: ["id"];
          },
        ];
      };
      semesters: {
        Row: {
          contribution_amount_etb: number;
          created_at: string;
          created_by: string | null;
          end_date: string;
          id: string;
          name: string;
          payment_account_info: string;
          payment_instructions: string;
          reminder_frequency_hours: number;
          reminders_enabled: boolean;
          start_date: string;
          updated_at: string;
        };
        Insert: {
          contribution_amount_etb: number;
          created_at?: string;
          created_by?: string | null;
          end_date: string;
          id?: string;
          name: string;
          payment_account_info: string;
          payment_instructions: string;
          reminder_frequency_hours?: number;
          reminders_enabled?: boolean;
          start_date: string;
          updated_at?: string;
        };
        Update: {
          contribution_amount_etb?: number;
          created_at?: string;
          created_by?: string | null;
          end_date?: string;
          id?: string;
          name?: string;
          payment_account_info?: string;
          payment_instructions?: string;
          reminder_frequency_hours?: number;
          reminders_enabled?: boolean;
          start_date?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      system_bootstrap_locks: {
        Row: {
          completed_at: string;
          completed_by: string | null;
          lock_key: string;
        };
        Insert: {
          completed_at?: string;
          completed_by?: string | null;
          lock_key: string;
        };
        Update: {
          completed_at?: string;
          completed_by?: string | null;
          lock_key?: string;
        };
        Relationships: [];
      };
      telegram_link_tokens: {
        Row: {
          created_at: string;
          expires_at: string;
          profile_id: string;
          token_hash: string;
          used_at: string | null;
        };
        Insert: {
          created_at?: string;
          expires_at: string;
          profile_id: string;
          token_hash: string;
          used_at?: string | null;
        };
        Update: {
          created_at?: string;
          expires_at?: string;
          profile_id?: string;
          token_hash?: string;
          used_at?: string | null;
        };
        Relationships: [];
      };
      telegram_notification_outbox: {
        Row: {
          attempt_count: number;
          created_at: string;
          event_key: string;
          event_type: "post_published";
          id: string;
          last_error: string | null;
          max_attempts: number;
          next_attempt_at: string;
          payload: Json;
          post_id: string | null;
          processed_at: string | null;
          status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
          updated_at: string;
        };
        Insert: {
          attempt_count?: number;
          created_at?: string;
          event_key: string;
          event_type: "post_published";
          id?: string;
          last_error?: string | null;
          max_attempts?: number;
          next_attempt_at?: string;
          payload?: Json;
          post_id?: string | null;
          processed_at?: string | null;
          status?: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
          updated_at?: string;
        };
        Update: {
          attempt_count?: number;
          created_at?: string;
          event_key?: string;
          event_type?: "post_published";
          id?: string;
          last_error?: string | null;
          max_attempts?: number;
          next_attempt_at?: string;
          payload?: Json;
          post_id?: string | null;
          processed_at?: string | null;
          status?: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
          updated_at?: string;
        };
        Relationships: [];
      };
      telegram_post_deliveries: {
        Row: {
          error_message: string | null;
          id: string;
          outbox_id: string;
          post_id: string;
          sent_at: string;
          status: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id: string;
          telegram_message_id: string | null;
        };
        Insert: {
          error_message?: string | null;
          id?: string;
          outbox_id: string;
          post_id: string;
          sent_at?: string;
          status: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id: string;
          telegram_message_id?: string | null;
        };
        Update: {
          error_message?: string | null;
          id?: string;
          outbox_id?: string;
          post_id?: string;
          sent_at?: string;
          status?: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id?: string;
          telegram_message_id?: string | null;
        };
        Relationships: [];
      };
      telegram_reminder_deliveries: {
        Row: {
          error_message: string | null;
          id: string;
          semester_id: string;
          sent_at: string;
          status: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id: string;
          telegram_message_id: string | null;
        };
        Insert: {
          error_message?: string | null;
          id?: string;
          semester_id: string;
          sent_at?: string;
          status: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id: string;
          telegram_message_id?: string | null;
        };
        Update: {
          error_message?: string | null;
          id?: string;
          semester_id?: string;
          sent_at?: string;
          status?: "SENT" | "FAILED" | "BLOCKED";
          subscriber_id?: string;
          telegram_message_id?: string | null;
        };
        Relationships: [];
      };
      telegram_subscribers: {
        Row: {
          bot_blocked: boolean;
          created_at: string;
          first_name: string | null;
          id: string;
          is_active: boolean;
          last_interaction_at: string;
          last_name: string | null;
          profile_id: string | null;
          telegram_chat_id: string;
          telegram_user_id: string;
          telegram_username: string | null;
          updated_at: string;
        };
        Insert: {
          bot_blocked?: boolean;
          created_at?: string;
          first_name?: string | null;
          id?: string;
          is_active?: boolean;
          last_interaction_at?: string;
          last_name?: string | null;
          profile_id?: string | null;
          telegram_chat_id: string;
          telegram_user_id: string;
          telegram_username?: string | null;
          updated_at?: string;
        };
        Update: {
          bot_blocked?: boolean;
          created_at?: string;
          first_name?: string | null;
          id?: string;
          is_active?: boolean;
          last_interaction_at?: string;
          last_name?: string | null;
          profile_id?: string | null;
          telegram_chat_id?: string;
          telegram_user_id?: string;
          telegram_username?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      telegram_webhook_events: {
        Row: {
          event_type: string;
          received_at: string;
          telegram_user_id: string | null;
          update_id: string;
        };
        Insert: {
          event_type: string;
          received_at?: string;
          telegram_user_id?: string | null;
          update_id: string;
        };
        Update: {
          event_type?: string;
          received_at?: string;
          telegram_user_id?: string | null;
          update_id?: string;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "app_users";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      increment_view: { Args: { _post_id: string }; Returns: undefined };
      create_app_account: {
        Args: {
          _expires_at: string;
          _full_name: string;
          _password_hash: string;
          _phone: string;
          _token_hash: string;
        };
        Returns: string;
      };
      consume_app_auth_attempt: {
        Args: { _key_hash: string; _limit: number; _window_seconds: number };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "moderator" | "user";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const;
