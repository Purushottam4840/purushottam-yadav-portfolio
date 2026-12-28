// EDIT THIS FILE to add your details and work. Put files in /public and use paths like '/videos/reel1.mp4'.
export const contact = {
  email: 'noxvid0@gmail.com',
  whatsapp: '919301447316',
  instagram: 'https://www.instagram.com/thec_reator07/',
  youtube: 'https://www.youtube.com/@tlbittu4840',
  linkedin: 'https://www.linkedin.com/in/purushottam-yadav-303178459',
}
export const media = {
  heroVideo: '',   // e.g. '/videos/showreel.mp4' (short, muted, compressed)
  profile: '/images/profile.png',
}
export const categories = ['YouTube Videos', 'Reels', 'Cinematic', 'Travel Vlogs']
// video: an .mp4 path or a YouTube embed URL (https://www.youtube.com/embed/ID)
export const projects = categories.flatMap((category) =>
  (category === 'Travel Vlogs' ? [1] : [1, 2]).map((n) => category === 'YouTube Videos' && n === 1
    ? { category, title: 'Cinematic Video edit', thumb: '/images/youtube-1.jpg', video: '/videos/youtube-1.mp4' }
    : category === 'YouTube Videos' && n === 2
    ? { category, title: 'YouTube Video Project', thumb: '/images/youtube-2.png', video: '/videos/youtube-2.mp4', aspectRatio: 9 / 16 }
    : category === 'Reels' && n === 1
    ? { category, title: 'Reels Short 1', thumb: '/images/reels-short-2.png', video: '/videos/reels-short-2.mp4', aspectRatio: 9 / 16 }
    : category === 'Reels' && n === 2
    ? { category, title: 'Reels Short 2', thumb: '/images/reels-short-1.jpg', video: '/videos/reels-short-1.mp4', aspectRatio: 4 / 7 }
    : category === 'Cinematic' && n === 1
    ? { category, title: 'Cinematic Project 1', thumb: '/images/cinematic-1.jpg', video: '/videos/cinematic-1.mp4' }
    : category === 'Cinematic' && n === 2
    ? { category, title: 'Cinematic Project 2', thumb: '/images/cinematic-2.jpg', video: '/videos/cinematic-2.mp4' }
    : category === 'Travel Vlogs' && n === 1
    ? { category, title: 'Your travel vlog project', thumb: '/images/travel-vlog.png', video: '/videos/travel-vlog.mp4', aspectRatio: 9 / 16 }
    : { category, title: `Your ${category} project ${n}`, thumb: '', video: '' }))
export const services = [
  ['YouTube Video Editing', 'Tight pacing, clean cuts, captions and sound that keep viewers watching.'],
  ['Instagram Reels', 'Vertical edits with a strong opening and cuts timed to the beat.'],
  ['Cinematic Video Editing', 'Mood, rhythm and composition shaped into a story that feels like film.'],
  ['Travel & Lifestyle Vlogs', 'Hours of footage turned into a journey worth watching.'],
  ['Color Grading', 'Correction and a consistent look, finished in DaVinci Resolve.'],
  ['Short-form Content Editing', 'Punchy edits for Shorts and social feeds.'],
]
export const skills = ['DaVinci Resolve', 'Color Grading', 'Sound Design', 'Video Transitions', 'Storytelling', 'Motion Graphics']
export const workflow = [
  ['Understanding the Idea', 'We discuss your goal, audience and references.'],
  ['Footage Selection', 'I go through the raw clips and pick the strongest moments.'],
  ['Editing & Storytelling', 'The cut takes shape with structure and pacing.'],
  ['Color Grading', 'Shots are matched and given their look.'],
  ['Sound Design', 'Music, effects and dialogue are balanced.'],
  ['Final Delivery', 'You get files exported for your platform.'],
]
