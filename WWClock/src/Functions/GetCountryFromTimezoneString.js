function getCountryFromTimezoneString(obj, timezone) {
    const countryTimeZonePair = Object.values(obj).flat().find(pair => pair[1] === timezone);
    if (countryTimeZonePair === undefined) {
        return `${timezone} does not correspond to any timezone.`;
    }
    const [country, tz] = countryTimeZonePair;
    return country;
}

export default getCountryFromTimezoneString;