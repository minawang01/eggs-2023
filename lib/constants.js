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
    { value: '', label: 'major' },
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

export {targetDate, schoolDropdown, majorDropdown, profileSelectConfig, profileInfo, infoToValue, zodiacDropdown, noMatchesExplanation}