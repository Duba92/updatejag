//#region node_modules/.nitro/vite/services/ssr/assets/constants-BTsVmUlN.js
var POST_CATEGORIES = [
	"First-Year Experience",
	"Academic Success",
	"GPA Improvement",
	"Department Selection",
	"Campus Life",
	"Accommodation",
	"Financial Challenges",
	"Personal Development",
	"Technology and Learning",
	"Career Experience",
	"Internship Experience",
	"Scholarship Experience",
	"Leadership",
	"Study Tips",
	"Other Experiences"
];
var ACADEMIC_YEARS = [
	"Pre-university",
	"1st year",
	"2nd year",
	"3rd year",
	"4th year",
	"5th year",
	"6th year",
	"7th year",
	"Graduated"
];
function isGraduatedAcademicYear(year) {
	const normalized = year?.trim().toLowerCase();
	return normalized === "graduated" || normalized === "graduate" || normalized === "alumni";
}
var IMAGE_TYPES = [
	"image/jpeg",
	"image/png",
	"image/webp"
];
var AUDIO_TYPES = [
	"audio/mpeg",
	"audio/mp3",
	"audio/wav",
	"audio/x-wav",
	"audio/wave",
	"audio/mp4",
	"audio/x-m4a",
	"audio/m4a",
	"audio/ogg",
	"audio/webm"
];
/** Validates a file against allowed types and a size limit. Returns an error message or null. */
function validateFile(file, types, maxMb) {
	const ext = file.name.split(".").pop()?.toLowerCase();
	if (!(types.includes(file.type) || !file.type && !!ext && (types === AUDIO_TYPES ? [
		"mp3",
		"wav",
		"m4a",
		"ogg",
		"webm"
	] : [
		"jpg",
		"jpeg",
		"png",
		"webp"
	]).includes(ext))) return `${file.name}: this file type isn't supported.`;
	if (file.size > maxMb * 1024 * 1024) return `${file.name} is larger than ${maxMb} MB.`;
	return null;
}
//#endregion
export { validateFile as a, isGraduatedAcademicYear as i, IMAGE_TYPES as n, POST_CATEGORIES as r, ACADEMIC_YEARS as t };
