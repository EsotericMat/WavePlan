export interface ChannelTemplate {
  id: string
  name: string
  description: string
  channels: {
    name: string
    instrumentType: string
    isCustom: boolean
    notes: string
  }[]
}

export const channelTemplates: ChannelTemplate[] = [
  {
    id: 'band-basic',
    name: 'Basic Band',
    description: 'Essential tracks for a typical band setup',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Main vocal track' },
      { name: 'Bass Guitar', instrumentType: 'Bass', isCustom: false, notes: 'Low-end foundation' },
      { name: 'Acoustic Guitar', instrumentType: 'Acoustic Guitar', isCustom: false, notes: 'Rhythm acoustic' },
      { name: 'Electric Guitar', instrumentType: 'Electric Guitar', isCustom: false, notes: 'Lead electric guitar' },
      { name: 'Drums', instrumentType: 'Drums', isCustom: false, notes: 'Full drum kit' }
    ]
  },
  {
    id: 'singer-songwriter',
    name: 'Singer-Songwriter',
    description: 'Simple acoustic setup for solo artists',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Main vocal melody' },
      { name: 'Backing Vocals', instrumentType: 'Backing Vocals', isCustom: false, notes: 'Harmony vocals' },
      { name: 'Acoustic Guitar', instrumentType: 'Acoustic Guitar', isCustom: false, notes: 'Main accompaniment' },
      { name: 'Piano', instrumentType: 'Piano', isCustom: false, notes: 'Supporting keys' }
    ]
  },
  {
    id: 'electronic',
    name: 'Electronic',
    description: 'Modern electronic music production setup',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Processed lead vocals' },
      { name: 'Bass Synth', instrumentType: 'Synth Bass', isCustom: true, notes: 'Sub bass synth' },
      { name: 'Lead Synth', instrumentType: 'Lead Synth', isCustom: false, notes: 'Main synthesizer melody' },
      { name: 'Synth Pad', instrumentType: 'Synth Pad', isCustom: false, notes: 'Atmospheric pads' },
      { name: 'Kick', instrumentType: 'Kick', isCustom: false, notes: 'Electronic kick drum' },
      { name: 'Snare', instrumentType: 'Snare', isCustom: false, notes: 'Snare/clap' },
      { name: 'Hi-Hats', instrumentType: 'Hi-Hats', isCustom: false, notes: 'Hi-hat pattern' },
      { name: 'FX & Risers', instrumentType: 'FX', isCustom: true, notes: 'Sound effects and transitions' }
    ]
  },
  {
    id: 'rock-full',
    name: 'Full Rock Band',
    description: 'Complete rock band with multiple guitars and vocals',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Main vocalist' },
      { name: 'Backing Vocals', instrumentType: 'Backing Vocals', isCustom: false, notes: 'Harmony and gang vocals' },
      { name: 'Bass Guitar', instrumentType: 'Bass', isCustom: false, notes: 'Bass guitar foundation' },
      { name: 'Rhythm Guitar L', instrumentType: 'Electric Guitar', isCustom: false, notes: 'Left-panned rhythm' },
      { name: 'Rhythm Guitar R', instrumentType: 'Electric Guitar', isCustom: false, notes: 'Right-panned rhythm' },
      { name: 'Lead Guitar', instrumentType: 'Electric Guitar', isCustom: false, notes: 'Solo and lead parts' },
      { name: 'Kick', instrumentType: 'Kick', isCustom: false, notes: 'Kick drum' },
      { name: 'Snare', instrumentType: 'Snare', isCustom: false, notes: 'Snare drum' },
      { name: 'Hi-Hats', instrumentType: 'Hi-Hats', isCustom: false, notes: 'Hi-hat cymbals' },
      { name: 'Toms', instrumentType: 'Toms', isCustom: true, notes: 'Tom drums' },
      { name: 'Cymbals', instrumentType: 'Cymbals', isCustom: true, notes: 'Crash and ride cymbals' },
      { name: 'Keys/Piano', instrumentType: 'Piano', isCustom: false, notes: 'Supporting keyboards' }
    ]
  },
  {
    id: 'hip-hop',
    name: 'Hip-Hop',
    description: 'Modern hip-hop and rap production setup',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Main rap vocal' },
      { name: 'Ad-Libs', instrumentType: 'Ad-Libs', isCustom: true, notes: 'Vocal ad-libs and doubles' },
      { name: 'Hook Vocals', instrumentType: 'Hook Vocals', isCustom: true, notes: 'Sung hook/chorus' },
      { name: '808 Bass', instrumentType: '808 Bass', isCustom: true, notes: 'Sub-bass 808' },
      { name: 'Kick', instrumentType: 'Kick', isCustom: false, notes: 'Punchy kick drum' },
      { name: 'Snare/Clap', instrumentType: 'Snare', isCustom: false, notes: 'Snare or handclap' },
      { name: 'Hi-Hats', instrumentType: 'Hi-Hats', isCustom: false, notes: 'Trap-style hi-hats' },
      { name: 'Melody', instrumentType: 'Melody', isCustom: true, notes: 'Main melodic element' },
      { name: 'Strings/Pads', instrumentType: 'Strings', isCustom: true, notes: 'String sections or pads' },
      { name: 'Percussion', instrumentType: 'Percussion', isCustom: false, notes: 'Additional percussive elements' }
    ]
  },
  {
    id: 'jazz-combo',
    name: 'Jazz Combo',
    description: 'Traditional jazz ensemble setup',
    channels: [
      { name: 'Lead Vocal', instrumentType: 'Lead Vocal', isCustom: false, notes: 'Jazz vocals' },
      { name: 'Piano', instrumentType: 'Piano', isCustom: false, notes: 'Jazz piano' },
      { name: 'Upright Bass', instrumentType: 'Upright Bass', isCustom: true, notes: 'Acoustic bass' },
      { name: 'Drums', instrumentType: 'Drums', isCustom: false, notes: 'Jazz drum kit' },
      { name: 'Saxophone', instrumentType: 'Saxophone', isCustom: true, notes: 'Sax solo instrument' },
      { name: 'Trumpet', instrumentType: 'Trumpet', isCustom: true, notes: 'Brass section' },
      { name: 'Guitar', instrumentType: 'Guitar', isCustom: false, notes: 'Jazz guitar' }
    ]
  }
]

export const getTemplateById = (id: string): ChannelTemplate | undefined => {
  return channelTemplates.find(template => template.id === id)
}

export const getTemplatesByGenre = (genre: string): ChannelTemplate[] => {
  const genreLower = genre.toLowerCase()
  return channelTemplates.filter(template => {
    const templateName = template.name.toLowerCase()
    const templateDesc = template.description.toLowerCase()
    return templateName.includes(genreLower) || templateDesc.includes(genreLower)
  })
}