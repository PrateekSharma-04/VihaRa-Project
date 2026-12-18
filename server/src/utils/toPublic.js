// Response shaping: only the listed fields leave the API, in this order
const pick = (fields) => (record) =>
  Object.fromEntries(
    fields.filter((field) => record[field] !== undefined).map((field) => [field, record[field]])
  );

const provenance = ["status", "source"];
const isDemo = (record) => record.status === "demo";

// A place inside a district, as the website has it
export const toDistrictPlace = pick(["id", "name", "description", "image"]);

export const toPlace = pick(["id", "districtId", "name", "description", "image", ...provenance]);

export const toDistrict = (district, places) => ({
  ...pick(["id", "name", "region", "landscapes", "tagline", "heroImage", "overview", "bestTime", "quickFacts", "culture"])(district),
  places: places.map(toDistrictPlace),
  tips: district.tips,
  isDemo: isDemo(district),
  ...pick(provenance)(district),
});

const storyFields = pick(["id", "title", "category", "excerpt", "coverImage", "author", "date", "readTime", "content", "relatedIds"]);

export const toStory = (story) => ({
  ...storyFields(story),
  isDemo: isDemo(story),
  ...pick(provenance)(story),
});

export const toSafetyContact = pick(["id", "name", "type", "scope", "districtId", "phone", "phones", "email", "place", "lastChecked", "notes", ...provenance]);

// networkKm and relativeDistance are research figures and are not listed
export const toVillage = pick(["id", "name", "districtId", "state", "role", "zone", "inPilot", "recognitions", "baseTown", "pincode", "location", "coordSource", "visibility", "scope", "notes", ...provenance]);

export const toGiProduct = pick(["id", "name", "kind", "area", "districtId", "registryDetail", "verificationNote", ...provenance]);

export const toProgramme = pick(["id", "villageOrCluster", "districtId", "programme", "runBy", "year", "detail", ...provenance]);
