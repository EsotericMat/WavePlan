-- WavePlan Database Schema
-- Music Producer Management System

-- Users table for authentication and user management
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table for song management
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    track_title VARCHAR(255) NOT NULL,
    artist_name VARCHAR(255) NOT NULL,
    bpm INTEGER CHECK (bpm > 0 AND bpm <= 300),
    key_scale VARCHAR(50),
    genre_tags TEXT[], -- Array of genre tags
    target_deadline DATE,
    status VARCHAR(50) CHECK (status IN ('Pre-Production', 'Recording', 'Mixing', 'Mastering', 'Done')) DEFAULT 'Pre-Production',
    spotify_url VARCHAR(500),
    youtube_url VARCHAR(500),
    soundcloud_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Channels table for individual tracks/instruments
CREATE TABLE channels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    instrument_type VARCHAR(100), -- e.g., 'Kick', 'Snare', 'Lead Vocal', 'Bass', etc.
    is_custom BOOLEAN DEFAULT FALSE, -- TRUE if user created custom instrument name
    workflow_state VARCHAR(50) CHECK (workflow_state IN ('Idea', 'Writing', 'Recorded', 'Edited', 'Mix Ready')) DEFAULT 'Idea',
    order_index INTEGER DEFAULT 0, -- For sorting channels in UI
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Standard instrument types lookup table
CREATE TABLE standard_instruments (
    id SERIAL PRIMARY KEY,
    category VARCHAR(50) NOT NULL, -- e.g., 'Drums', 'Bass', 'Vocals', 'Guitars', 'Keys', 'Synths'
    name VARCHAR(100) NOT NULL,
    display_order INTEGER DEFAULT 0
);

-- Insert standard instruments
INSERT INTO standard_instruments (category, name, display_order) VALUES
('Drums', 'Kick', 1),
('Drums', 'Snare', 2),
('Drums', 'Hi-Hats', 3),
('Drums', 'Percussion', 4),
('Bass', 'Bass', 5),
('Vocals', 'Lead Vocal', 6),
('Vocals', 'Backing Vocals', 7),
('Guitars', 'Acoustic Guitar', 8),
('Guitars', 'Electric Guitar', 9),
('Keys', 'Piano', 10),
('Synths', 'Synth Pad', 11),
('Synths', 'Lead Synth', 12);

-- Indexes for performance
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_channels_project_id ON channels(project_id);
CREATE INDEX idx_channels_workflow_state ON channels(workflow_state);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to auto-update updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_channels_updated_at BEFORE UPDATE ON channels
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- View for project progress calculation
CREATE VIEW project_progress AS
SELECT 
    p.id,
    p.track_title,
    p.artist_name,
    p.status,
    COUNT(c.id) as total_channels,
    COUNT(CASE WHEN c.workflow_state = 'Mix Ready' THEN 1 END) as completed_channels,
    CASE 
        WHEN COUNT(c.id) = 0 THEN 0
        ELSE ROUND((COUNT(CASE WHEN c.workflow_state = 'Mix Ready' THEN 1 END)::FLOAT / COUNT(c.id)::FLOAT) * 100, 1)
    END as progress_percentage
FROM projects p
LEFT JOIN channels c ON p.id = c.project_id
GROUP BY p.id, p.track_title, p.artist_name, p.status;