CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  href TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications_self_access" ON notifications
  FOR ALL
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION notify_mentions()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, body, href)
  SELECT
    unnest(NEW.mentions),
    'mention',
    'You were mentioned in a comment',
    NEW.text,
    '/contracts/' || (SELECT contract_id FROM comment_threads WHERE id = NEW.thread_id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_comment_mention
  AFTER INSERT ON comment_messages
  FOR EACH ROW
  EXECUTE FUNCTION notify_mentions();

