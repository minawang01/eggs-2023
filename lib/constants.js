const deployedURL = "senior-scramble-2023.vercel.app"
const localURL = "http://localhost:3000"

const targetDate = new Date("2023-05-01T00:00:00")
const schoolDropdown = {
    title: "school",
    options: ["Barnard", "CC", "SEAS"]
}

const zodiacDropdown = {
    title: 'zodiac sign',
    options: ["Capricorn", "Aquarius", "Pisces", "Aries", "Gemini","Taurus", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"]
}

const majorDropdown = [
    { value: 'computer science', label: 'Computer Science' },
    { value: 'political science', label: 'Political Science' },
]
const profileSelectConfig = {
    uni: true,
    instagram: true,
    profile_photo: true,
    school: true,
    major: true,
    minor: true,
    bio: true,
    quote: true,
    zodiac: true,
    status: true,
}

const profilePillSelectConfig = {
    uni: true,
    profile_photo: true,
    school: true,
    major: true
}

const profileInfo = ["bio", "quote", "instagram", "school", "major", "minor", "zodiac"]

const infoToValue = {
    bio: "bio",
    quote: "senior quote",
    instagram: "instagram",
    school: "school",
    major: "major",
    minor: "minor/concentration",
    zodiac: "zodiac sign"
}

const noMatchesExplanation = "Hello! At this moment, matches haven't been released yet, but they will be released on May 1st! Until then, make sure to keep scrambling! :)"
const onboardingExplanation = [
    "view as many profiles as you’d like",
    "if you’re ready to scramble’em, hit 'Scramble!'",
    "if you want to notify someone even if they don't scramble you back, hit 'Notify!'",
    "matches and notifications will be released on May 1st, so you can change your list up until then",
    "you can scramble 10 people MAX, choose wisely"
]

const searchExplanation = "Search a UNI to start scrambling!"

const defaultPhoto = '/default_img.png'

export {deployedURL, localURL, defaultPhoto, profilePillSelectConfig, targetDate, schoolDropdown, majorDropdown, profileSelectConfig, profileInfo, infoToValue, zodiacDropdown, noMatchesExplanation, onboardingExplanation, searchExplanation}