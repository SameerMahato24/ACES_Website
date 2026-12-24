
import pg from 'pg';

const { Pool, Client } = pg;

// Existing PostgreSQL pool for local development and Render.
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true'
    ? { rejectUnauthorized: false }
    : undefined,
});

/**
 * Creates a PostgreSQL client for Cloudflare Hyperdrive.
 * The caller must connect and close this client.
 */
export async function createHyperdriveClient(connectionString) {
  if (!connectionString) {
    throw new Error('Cloudflare Hyperdrive connection string is missing.');
  }

  return new Client({
    connectionString,
  });
}

const SEED_EVENTS = [
  {
    id: 'aces-freshers-party',
    slug: 'freshers-party',
    title: "ACES Freshers' Party",
    tagline: 'Disco Lights, Electric Beats & A Warm Computer Dept Welcome',
    theme: 'Midnight Disco & Neon Laurel',
    date_label: 'Upcoming Flagship',
    event_iso: '2027-01-24T15:00:00+05:30',
    time_label: '3:00 PM — 5:00 PM',
    venue: 'Fountain Area, Main SIT Computer Engineering Building',
    capacity: 300,
    category: 'Welcome Celebration',
    status: 'Upcoming Flagship',
    priority: 1,
    description:
      "Get ready for an unforgettable afternoon of mirror-ball spotlights, upbeat music, fun icebreakers, Mr. & Ms. Freshers titles, and unforgettable memories welcoming the newest batch of Computer Engineering stars into the ACES family.",
    highlights: [
      'Spinning Disco Ball & Spotlight Dance Floor (3:00 PM – 5:00 PM)',
      'Mr. & Ms. Freshers Crown, Ramp Walk & Fun Rounds',
      'Live Anchoring, Talent Showcases & DJ Beats',
      'Interactive Senior–Junior Connect & Polaroid Booth',
    ],
    dress_code: 'Party Glam / Midnight Neon Chic',
    accent: 'disco',
    custom_fields: [
      {
        name: 'participation_track',
        label: 'Participation Track',
        type: 'select',
        options: [
          'Party Attendee',
          'Mr. / Ms. Freshers Contender',
          'Stage Performance (Dance / Singing / Skit)',
        ],
        required: true,
      },
      {
        name: 'song_dedication',
        label: 'DJ Track Request or Talent Note (Optional)',
        type: 'text',
        placeholder: 'e.g., High-energy Bollywood / EDM track',
        required: false,
      },
    ],
  },
  {
    id: 'aces-aarambh',
    slug: 'aces-aarambh',
    title: 'ACES AARAMBH',
    tagline: '9 Arenas of Art, Gaming, Dance, Code, Hardware, Storytelling, Clue Hunt & Placements',
    theme: 'Catalyst for Growth · Annual Tech-Cultural Conclave',
    date_label: 'Coming Soon',
    event_iso: '',
    time_label: 'Coming Soon',
    venue: 'SIT Computer Engineering Main Building',
    capacity: 500,
    category: 'Annual Mega Fest',
    status: 'Coming Soon',
    priority: 2,
    description:
      'ACES AARAMBH brings art, esports, dance, software, hardware, photography, filmmaking, clue-and-code hunting, and placement prep together in a festival of nine arenas. Explore KALAKRITI for live art, KURUKSHETRA for gaming, NRITYA for dance, KALPA for a hackathon, YANTRA for hardware models, DRISHTI for solo photography with a story behind every image, DRISHYA for short films made by teams of up to three, CHAKRAVYUH for a team clue-and-code hunt across spots, and VIJAYPATH for a solo placement preparation series.',
    highlights: [
      'KALAKRITI - Painting Competition (Canvas & Live Art)',
      'KURUKSHETRA - Gaming Competition (Esports Arena)',
      'NRITYA - Dancing Competition (Solo, Duet & Crew)',
      'KALPA - Hackathon (Build & Pitch Real Solutions)',
      'YANTRA - Hardware Model Exhibition (IoT & Robotics)',
      'DRISHTI - Photography Competition (Solo; explain the meaning behind your photo)',
      'DRISHYA - Short Film Making Competition (Maximum 3 participants)',
      'CHAKRAVYUH - Code & Clue Hunt (Team trail; solve codes & clues across spots)',
      'VIJAYPATH - Placement Preparation Series (Solo; Aptitude, GD, Coding & Interview)',
    ],
    dress_code: 'Fest Casual / Team Uniform',
    accent: 'aarambh',
    custom_fields: [
      {
        name: 'competition',
        label: 'Select AARAMBH Competition',
        type: 'select',
        options: [
          'KALAKRITI - Painting Competition',
          'KURUKSHETRA - Gaming Competition',
          'NRITYA - Dancing Competition',
          'KALPA - Hackathon',
          'YANTRA - Hardware Model Exhibition',
          'DRISHTI - Photography Competition',
          'DRISHYA - Short Film Making Competition',
          'CHAKRAVYUH - Code & Clue Hunt',
          'VIJAYPATH - Placement Preparation Series',
        ],
        required: true,
      },
      {
        name: 'entry_mode',
        label: 'Participation Format',
        type: 'select',
        options: ['Solo Entry', 'Duo (2 participants)', 'Quad (4 participants)'],
        required: true,
      },
      {
        name: 'team_or_project_name',
        label: 'Team Name / Project or Artwork Title',
        type: 'text',
        placeholder: 'e.g., Team Phoenix / Smart IoT Rover / Canvas Title',
        required: false,
      },
    ],
  },
];

/**
 * Runs an authorized database transaction.
 *
 * Default pool:
 *   Used by local development and Render.
 *
 * Injected PostgreSQL Client:
 *   Used by Cloudflare Workers with Hyperdrive.
 */
export async function withAuthorizedTransaction(
  actorRole,
  fn,
  database = pool
) {
  if (!actorRole || !['portal', 'admin', 'system'].includes(actorRole)) {
    throw new Error('Unauthorized database actor role.');
  }

  // Only Pool instances need a separately acquired client.
  const ownsClient = database instanceof Pool;

  const client = ownsClient
    ? await database.connect()
    : database;

  try {
    await client.query('BEGIN');

    await client.query(
      "SELECT set_config('app.actor_role', $1, true)",
      [actorRole]
    );

    const result = await fn(client);

    await client.query('COMMIT');

    return result;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      console.error(
        'Database transaction rollback failed:',
        rollbackError
      );
    }

    throw err;
  } finally {
    if (ownsClient) {
      client.release();
    }
  }
}

/**
 * Initializes or migrates the database.
 *
 * Run during local or Render startup.
 * Do not run this for every Cloudflare Worker request.
 */
export async function initDatabase(database = pool) {
  if (database === pool && !process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }

  await database.query(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      theme TEXT NOT NULL,
      date_label TEXT NOT NULL,
      event_iso TEXT NOT NULL,
      time_label TEXT NOT NULL,
      venue TEXT NOT NULL,
      capacity INTEGER NOT NULL DEFAULT 300,
      category TEXT NOT NULL,
      status TEXT NOT NULL,
      priority INTEGER NOT NULL DEFAULT 1,
      description TEXT NOT NULL,
      highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
      dress_code TEXT,
      accent TEXT NOT NULL,
      custom_fields JSONB NOT NULL DEFAULT '[]'::jsonb
    );

    CREATE TABLE IF NOT EXISTS registrations (
      id BIGSERIAL PRIMARY KEY,
      registration_code TEXT UNIQUE NOT NULL,
      pass_number TEXT UNIQUE,
      competition_key TEXT NOT NULL DEFAULT 'GENERAL',
      pass_signature TEXT,
      event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      event_title TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      roll_number TEXT NOT NULL,
      branch TEXT NOT NULL,
      year_of_study TEXT NOT NULL,
      extra_details JSONB NOT NULL DEFAULT '{}'::jsonb,
      email_status TEXT NOT NULL DEFAULT 'pending',
      email_provider TEXT,
      email_error TEXT,
      email_sent_at TIMESTAMPTZ,
      checked_in BOOLEAN NOT NULL DEFAULT FALSE,
      checked_in_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Idempotent migrations for existing tables.
  await database.query(`
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS pass_number TEXT;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS competition_key TEXT NOT NULL DEFAULT 'GENERAL';
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS pass_signature TEXT;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS email_status TEXT NOT NULL DEFAULT 'pending';
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS email_provider TEXT;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS email_error TEXT;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS email_sent_at TIMESTAMPTZ;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS checked_in BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE registrations ADD COLUMN IF NOT EXISTS checked_in_at TIMESTAMPTZ;

    UPDATE registrations
    SET pass_number = registration_code
    WHERE pass_number IS NULL;

    ALTER TABLE registrations DROP CONSTRAINT IF EXISTS registrations_event_id_email_key;
    CREATE UNIQUE INDEX IF NOT EXISTS registrations_pass_number_unique_idx ON registrations (pass_number);
    CREATE UNIQUE INDEX IF NOT EXISTS registrations_event_comp_email_idx ON registrations (event_id, competition_key, email);
  `);

  await database.query(`
    DELETE FROM events
    WHERE id IN (
      'freshers-2027',
      'art-festival-2027',
      'codecraft-hackathon-2027'
    )
  `);

  for (const event of SEED_EVENTS) {
    await database.query(
      `
        INSERT INTO events (
          id, slug, title, tagline, theme, date_label, event_iso,
          time_label, venue, capacity, category, status, priority,
          description, highlights, dress_code, accent, custom_fields
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
          $11, $12, $13, $14, $15::jsonb, $16, $17, $18::jsonb
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          title = EXCLUDED.title,
          tagline = EXCLUDED.tagline,
          theme = EXCLUDED.theme,
          date_label = EXCLUDED.date_label,
          event_iso = EXCLUDED.event_iso,
          time_label = EXCLUDED.time_label,
          venue = EXCLUDED.venue,
          capacity = EXCLUDED.capacity,
          category = EXCLUDED.category,
          status = EXCLUDED.status,
          priority = EXCLUDED.priority,
          description = EXCLUDED.description,
          highlights = EXCLUDED.highlights,
          dress_code = EXCLUDED.dress_code,
          accent = EXCLUDED.accent,
          custom_fields = EXCLUDED.custom_fields
      `,
      [
        event.id,
        event.slug,
        event.title,
        event.tagline,
        event.theme,
        event.date_label,
        event.event_iso,
        event.time_label,
        event.venue,
        event.capacity,
        event.category,
        event.status,
        event.priority,
        event.description,
        JSON.stringify(event.highlights),
        event.dress_code,
        event.accent,
        JSON.stringify(event.custom_fields),
      ]
    );
  }

  console.log('PostgreSQL database initialized successfully.');
}

/**
 * Returns all events with registration counts.
 */
export async function getEventsWithCounts(database = pool) {
  const result = await database.query(`
    SELECT
      e.*,
      COUNT(r.id)::int AS registered_count
    FROM events e
    LEFT JOIN registrations r ON r.event_id = e.id
    GROUP BY e.id
    ORDER BY e.priority ASC
  `);

  return result.rows;
}
