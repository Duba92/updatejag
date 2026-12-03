CREATE TABLE public.system_bootstrap_locks (
  lock_key text PRIMARY KEY,
  completed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  completed_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.system_bootstrap_locks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.system_bootstrap_locks FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.system_bootstrap_locks TO service_role;
