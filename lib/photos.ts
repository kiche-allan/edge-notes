// Stock photos used across the site until your own replace them.
// All are free under the Unsplash License (https://unsplash.com/license) and load straight from Unsplash's CDN.
// To swap one: change `id` to your own image path (e.g. "/photos/my-bench.jpg") and update `by`.

export type PhotoRef = { id: string; alt: string; by: string };

export const PHOTOS = {
  // Health and gym
  "gym-bench": { id: "photo-1653773869760-5b0f846231fb", alt: "A man doing a bench press in a gym", by: "Aaron Barrera" },
  "gym-squat": { id: "photo-1513352098199-8ccf457b35a8", alt: "A man squatting with a barbell on his back", by: "Sam Sabourin" },
  "gym-deadlift": { id: "photo-1549060279-7e168fcee0c2", alt: "A lifter about to pull a barbell", by: "Jonathan Borba" },
  "gym-barbell": { id: "photo-1517836357463-d25dfeac3438", alt: "A lifter gripping a loaded barbell", by: "Victor Freitas" },
  "gym-dumbbell": { id: "photo-1583454110551-21f2fa2afe61", alt: "A lifter holding a dumbbell", by: "Anastase Maragos" },
  "gym-room": { id: "photo-1689877020200-403d8542d95d", alt: "A gym full of racks and weights", by: "Ambitious Studio | Rick Barrett" },
  "gym-floor": { id: "photo-1521804906057-1df8fdb718b7", alt: "A heavy barbell lifted from a rubber gym floor", by: "Victor Freitas" },
  "food-prep": { id: "photo-1543352632-5a4b24e4d2a6", alt: "Meal prep boxes with rice, vegetables and fruit", by: "Ella Olsson" },
  "desk-night": { id: "photo-1460794418188-1bb7dba2720d", alt: "Someone working at a laptop late in the evening", by: "Hannah Wei" },
  // Tech
  "tech-servers": { id: "photo-1584169417032-d34e8d805e8b", alt: "An aisle of server racks", by: "İsmail Enes Ayhan" },
  "tech-cables": { id: "photo-1558494949-ef010cbdcc31", alt: "Network cables plugged into a switch", by: "Taylor Vick" },
  "tech-rack": { id: "photo-1695668548342-c0c1ad479aee", alt: "A rack of servers", by: "Kevin Ache" },
  "tech-code": { id: "photo-1515879218367-8466d910aaa4", alt: "Code on a computer screen", by: "Chris Ried" },
  "tech-desk": { id: "photo-1498050108023-c5249f4df085", alt: "A laptop with code on a busy desk", by: "Christopher Gower" },
  "tech-night": { id: "photo-1772235231771-f17980e811e4", alt: "Someone coding on several screens at night", by: "Abdullahi Mohamud" },
  "phone": { id: "photo-1576814547952-f8531781d7ef", alt: "A hand holding an Android phone", by: "Olumide Bamgbelu" },
  "law-gavel": { id: "photo-1618771623063-6c3faa854a61", alt: "A judge's gavel on an open book", by: "Sasun Bughdaryan" },
  "law-books": { id: "photo-1505664194779-8beaceb93744", alt: "Law books on a shelf", by: "Giammarco Boscaro" },
  // Music
  "guitar-play": { id: "photo-1510915361894-db8b60106cb1", alt: "Hands playing an acoustic guitar", by: "Jefferson Santos" },
  "guitar-worship": { id: "photo-1587052655186-7c9fde446293", alt: "A man playing an acoustic guitar", by: "Becca Tapert" },
  "guitar-frets": { id: "photo-1520167112707-56e25f2d7d6e", alt: "Close-up of a guitar's frets", by: "Jacek Dylag" },
  "guitar-wall": { id: "photo-1558098329-a11cff621064", alt: "An acoustic guitar leaning on a wall", by: "Louis Hansel" },
  "guitar-hands": { id: "photo-1525201548942-d8732f6617a0", alt: "A man playing acoustic guitar", by: "Jacek Dylag" },
  // Photography and places
  "camera-hand": { id: "photo-1542038784456-1ea8e935640e", alt: "A camera held up in a forest", by: "Reinhart Julian" },
  "camera-canon": { id: "photo-1513031300226-c8fb12de9ade", alt: "Someone taking a photo with a Canon camera", by: "Ailbhe Flynn" },
  "giraffe-city": { id: "photo-1634662101368-fa8021773862", alt: "A giraffe with Nairobi's skyline behind it", by: "Grace Nandi" },
  "zebra": { id: "photo-1635595358293-03620e36be48", alt: "Zebras on dry grass", by: "Grace Nandi" },
  "giraffe-sunset": { id: "photo-1620693776767-e929c5724b49", alt: "A giraffe silhouetted at sunset", by: "Ahmed Galal" },
  "giraffe-acacia": { id: "photo-1523805009345-7448845a9e53", alt: "A giraffe behind an acacia tree in golden light", by: "Harshil Gudka" },
  "elephants": { id: "photo-1558907685-9f38cd850e1e", alt: "A herd of elephants near trees", by: "Photos By Beks" },
  "bird": { id: "photo-1691221890379-b9e028f3aada", alt: "A bird on a branch", by: "Evans Dims" },
  "mist-forest": { id: "photo-1632307941173-5d541ea1d940", alt: "A forest covered in fog", by: "Markos Mant" },
  "mist-trees": { id: "photo-1566422028746-e69f5004a099", alt: "Trees under white fog", by: "Matthew Daniels" },
  "mist-sun": { id: "photo-1636861903715-f30a283fb068", alt: "Morning sun through trees", by: "Stephanie Klepacki" },
  "green-hills": { id: "photo-1599657074544-27a171fb4d3c", alt: "Green hills at sunset", by: "Frames For Your Heart" },
  "nbo-skyline": { id: "photo-1611348524140-53c9a25263d6", alt: "Nairobi's skyline", by: "Amani Nation" },
  "nbo-bridge": { id: "photo-1669127300649-940337f1487e", alt: "A bridge with Nairobi behind it", by: "Wambui" },
  "nbo-towers": { id: "photo-1611144727915-ef30a08aaeb3", alt: "High-rise buildings in Nairobi", by: "Joecalih" },
  "nbo-night": { id: "photo-1596005554384-d293674c91d7", alt: "Water and trees at night in Nairobi", by: "Mustafa Omar" },
  "naivasha-sunset": { id: "photo-1706083642707-63a4ed57d068", alt: "Sunset over a lake ringed by trees", by: "Tony Samuel Gachie" },
  "hippos": { id: "photo-1679559429194-7fcc01396023", alt: "Two hippos swimming", by: "Vladan Raznatovic" },
  "pelican": { id: "photo-1562263904-0c37aafb9e8a", alt: "A white pelican", by: "Photos By Beks" },
} satisfies Record<string, PhotoRef>;

export type PhotoKey = keyof typeof PHOTOS;

export function isPhotoKey(k: unknown): k is PhotoKey {
  return typeof k === "string" && k in PHOTOS;
}

/** Image URL at a given width. Local paths ("/photos/...") are returned as they are. */
export function photoUrl(key: PhotoKey, w = 1200): string {
  const { id } = PHOTOS[key];
  if (id.startsWith("/")) return id;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}

/** Responsive srcset so phones download a small file and big screens a sharp one. */
export function photoSrcSet(key: PhotoKey, widths: number[]): string | undefined {
  if (PHOTOS[key].id.startsWith("/")) return undefined;
  return widths.map((w) => `${photoUrl(key, w)} ${w}w`).join(", ");
}

/** CSS background with an optional dark shade so text on top stays readable. */
export function photoBg(key: PhotoKey, w = 1200, shade = 0): string {
  const img = `center/cover no-repeat url("${photoUrl(key, w)}")`;
  return shade > 0 ? `linear-gradient(180deg, rgba(18,17,15,${shade * 0.4}) 0%, rgba(18,17,15,${shade}) 100%), ${img}` : img;
}

export function credit(key: PhotoKey): string {
  return `Photo: ${PHOTOS[key].by} / Unsplash`;
}

export const UNSPLASH = "https://unsplash.com/?utm_source=edge_notes&utm_medium=referral";
