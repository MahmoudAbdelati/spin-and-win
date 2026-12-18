-- One row per spin. Only what the privacy note promises: a scrambled email, the date, the prize,
-- the consent tick and when it happened. No name, no plain email, no IP address.
-- Safe to run again: "if not exists" skips it once the table is there.
create table if not exists entries (
  id          bigint generated always as identity primary key,
  -- HMAC-SHA256 of the email, as 64 hex characters. Same email + same key = same code.
  email_hash  char(64)    not null,
  -- The UK calendar date the entry counts for (lib/uk-date.ts), not the server's date.
  entry_date  date        not null,
  prize       text        not null check (prize in ('year-of-bowlful', 'treat-bag', 'discount-15', 'no-win')),
  -- The tick is required to play, so a row without it should never exist.
  consent     boolean     not null check (consent),
  created_at  timestamptz not null default now(),
  -- The rule "one entry per email per day", kept by the database itself.
  -- Even two taps at the same moment can't both get in.
  constraint one_entry_per_email_per_day unique (email_hash, entry_date)
);
