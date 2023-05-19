//const deployedURL = "https://senior-scramble-2023.vercel.app"
const deployedURL = "https://cuseniorscramble.com"
const localURL = "http://localhost:3000"

const targetDate = new Date("2023-05-01T00:00:00")
const roundTwoTargetDate = new Date("2023-05-17T23:00:00")
const roundTwoReleaseDate = new Date("2023-05-19T09:00:00")
const schoolDropdown = {
    title: "school",
    options: ["CC", "SEAS", "Barnard", "GS"]
}

const zodiacDropdown = {
    title: 'zodiac sign',
    options: ["Capricorn", "Aquarius", "Pisces", "Aries", "Gemini","Taurus", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"]
}

const profileSelectConfig = {
    uni: true,
    instagram: true,
    photo: true,
    school: true,
    major: true,
    minor: true,
    bio: true,
    quote: true,
    zodiac: true,
    status: true,
    sexual_orientation: true,
}

const profilePillSelectConfig = {
    uni: true,
    photo: true,
    school: true,
    major: true
}

const profileInfo = ["bio", "quote", "sexual_orientation", "instagram", "school", "major", "minor", "zodiac"]

const infoToValue = {
    bio: "bio",
    quote: "senior quote",
    sexual_orientation: "sexuality/sexual orientation",
    instagram: "instagram",
    school: "school",
    major: "major",
    minor: "minor/concentration",
    zodiac: "zodiac sign"
}

const noMatchesExplanation = "Hello! At this moment, matches haven't been released yet, but they will be released on May 1st! Until then, make sure to keep scrambling! :)"
const onboardingExplanation = [
    "Welcome to the second round of senior scramble! Graduation edition. For 24 hours, we are reopening senior scramble",
    "This round is notification only, so you can now only select to 'Notify' people that you want to scramble",
    "If you select 'Notify', that person will be notified that you chose to scramble them :)",
    "New notifications will be released on Wednesday night, May 17th, at 11 PM",
    "You will not be able to un-scramble or un-notify anyone that you have already selected to scramble with",
    "if you have any questions or feedback, you can email us at seniorscramble23@gmail.com or message our Instagram @cuseniorscramble2023 :)",
]

const searchExplanation = "Search a UNI to start scrambling!"

const defaultPhoto = '/transparentcrown.png'

export {roundTwoReleaseDate, roundTwoTargetDate, deployedURL, localURL, defaultPhoto, profilePillSelectConfig, targetDate, schoolDropdown, profileSelectConfig, profileInfo, infoToValue, zodiacDropdown, noMatchesExplanation, onboardingExplanation, searchExplanation}