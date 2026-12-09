import { siteURL } from "./ui.js";

// Optional roll or frame fields: date, location, medium, note; frame: camera, alt.
export const rolls = [
  {
    slug: "istanbul", id: "SY–FILM–001",
    title: "Between Two Continents", location: "Istanbul",
    date: "2–10 March 2025", medium: "Digital",
    cover: "DSC05866", previews: ["DSC05866", "DSC07053", "DSC07152"],
    description: "Shot in the streets and on the water while representing my school at the FRC regionals in Istanbul — domes and minarets in winter light, gulls trailing the Bosphorus ferries, and the small quiet corners in between.",
    related: { text: "IronPulse in the activity journal", href: "activity-film.html#ironpulse" },
    frames: [
      { id: "DSC05460", file: "city/DSC05460.jpg", title: "Dusk Lattice", caption: "Bare branches etch themselves against a violet winter dusk.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-02", camera: "Sony ILCE-7M3" },
      { id: "DSC05610", file: "city/DSC05610.jpg", title: "Passerby in Silver", caption: "A stranger crosses a street the low sun has turned to foil.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05612", file: "city/DSC05612.jpg", title: "Crossing the Golden Horn", caption: "Ferries and gulls share the strait below the bridge, in black and white.", width: 1200, height: 674, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05679", file: "city/DSC05679.jpg", title: "Light Through Stained Glass", caption: "Arched windows and calligraphy medallions inside one of Istanbul’s great mosques.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05690", file: "city/DSC05690.jpg", title: "A Ceiling of Lanterns", caption: "Chandeliers hover like constellations beneath the painted domes.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05704", file: "city/DSC05704.jpg", title: "The Quiet Hall", caption: "An empty prayer hall, its crimson carpet blooming under a ring of lamps.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05715", file: "city/DSC05715.jpg", title: "Rooftops of Two Eras", caption: "Ottoman domes up front; a modern skyline rising across the Golden Horn.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05718", file: "city/DSC05718.jpg", title: "Bosphorus Layers", caption: "Minarets, ferries and a distant bridge stack the strait in grey-blue.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05747", file: "city/DSC05747.jpg", title: "Flag Over the Wall", caption: "The crescent and star lifts above a weathered courtyard wall.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05785", file: "city/DSC05785.jpg", title: "Stone and Sky", caption: "A dome and its minaret hold their ground beneath rolling clouds.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05811", file: "city/DSC05811.jpg", title: "Circling the Spire", caption: "Gulls orbit a minaret’s tip in a white winter sky.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05815", file: "city/DSC05815.jpg", title: "The Wooden Balcony", caption: "An ornate Ottoman oriel clings to a stone façade beside winter branches.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05835", file: "city/DSC05835.jpg", title: "Rainy Corner", caption: "Traffic lights, a taxi and a lighthouse share an ordinary wet afternoon.", width: 1200, height: 701, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05837", file: "city/DSC05837.jpg", title: "The Old Jetty", caption: "A rusting pier steps out into a silver sea dotted with gulls.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05866", file: "city/DSC05866.jpg", title: "Hagia Sophia", caption: "Fifteen centuries of domes stacked against a moving sky.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05870", file: "city/DSC05870.jpg", title: "Gilded Finials", caption: "Gold crescents catch what little light the winter sky allows.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05888", file: "city/DSC05888.jpg", title: "The Hammam Dome", caption: "A pine bough leans over the stone dome of an old bathhouse.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05895", file: "city/DSC05895.jpg", title: "Minaret, Interrupted", caption: "A spire seen the way the city actually shows it — through branches.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC05917", file: "city/DSC05917.jpg", title: "The Hooded Crow", caption: "A crow keeps watch from bare branches against a pewter sky.", width: 1200, height: 673, smallWidth: 480, fullWidth: 1600, date: "2025-03-03", camera: "Sony ILCE-7M3" },
      { id: "DSC07053", file: "city/DSC07053.jpg", title: "Galata from the Water", caption: "The tower presides over a hillside of houses and a rank of ferries.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07106", file: "city/DSC07106.jpg", title: "Sun on the Sea", caption: "Nothing but light, scattered across the Bosphorus.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07127", file: "city/DSC07127.jpg", title: "Low Glide", caption: "A gull skims the glitter, wings spread wide.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07152", file: "city/DSC07152.jpg", title: "In the Wake", caption: "Gulls tumble through the churned turquoise behind the ferry.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07156", file: "city/DSC07156.jpg", title: "Solo Flight", caption: "One gull, one tanker, and a sea of haze.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07158", file: "city/DSC07158.jpg", title: "The Escort", caption: "A squadron of gulls keeps pace with the boat out of the harbor.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07163", file: "city/DSC07163.jpg", title: "Divers", caption: "Three gulls drop into the foam for whatever the propeller stirred up.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07223", file: "city/DSC07223.jpg", title: "The Orange Ship", caption: "A rescue vessel rests, improbably bright, against the Bosphorus hills.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07229", file: "city/DSC07229.jpg", title: "The Little Beacon", caption: "A striped channel light stands its post before the waterfront houses.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07346", file: "city/DSC07346.jpg", title: "Ferry to the Other Side", caption: "A commuter boat crosses toward a skyline dissolving in haze.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-03-10", camera: "Sony ILCE-7M3" },
      { id: "DSC07414", file: "city/DSC07414.jpg", title: "Through the Grille", caption: "A rusted window grate frames a fragment of Ottoman stone.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-03-10", camera: "Sony ILCE-7M3" },
    ],
  },
  {
    slug: "gongqing", id: "SY–FILM–002",
    title: "4:30 PM, Gongqing Forest Park", location: "Shanghai",
    date: "30 April 2025", medium: "Digital",
    cover: "DSC08102", previews: ["DSC08102", "DSC08019", "DSC07994"],
    description: "One afternoon in Shanghai's Gongqing Forest Park, when the light starts leaning sideways — maple canopies, a toy-like forest train, and gardens holding on to every color they have.",
    frames: [
      { id: "DSC07961", file: "gongqing/DSC07961.jpg", title: "Column and Canopy", caption: "Straight trunks hold up a ceiling of layered green.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07978", file: "gongqing/DSC07978.jpg", title: "Undergrowth", caption: "Broad leaves crowd the forest floor between dark trunks.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07980", file: "gongqing/DSC07980.jpg", title: "Streamside", caption: "Serrated leaves lean over a thread of water in the shade.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07993", file: "gongqing/DSC07993.jpg", title: "Maple Veil", caption: "A young maple spreads translucent green in the understory light.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07994", file: "gongqing/DSC07994.jpg", title: "Backlit", caption: "Late sun turns each maple leaf into its own small lamp.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07995", file: "gongqing/DSC07995.jpg", title: "The Draped Branch", caption: "Maple foliage cascades against a soft white sky.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07996", file: "gongqing/DSC07996.jpg", title: "Looking Up", caption: "Star-shaped leaves tile the sky from beneath the canopy.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC07997", file: "gongqing/DSC07997.jpg", title: "Sapling and Waterfall", caption: "A new maple stands sharp before a stream blurred to silk.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08019", file: "gongqing/DSC08019.jpg", title: "The Forest Train", caption: "The little red sightseeing train rattles between the trees.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08032", file: "gongqing/DSC08032.jpg", title: "Arrival", caption: "Head-on with the park’s green locomotive on its woodland track.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08041", file: "gongqing/DSC08041.jpg", title: "Ivy Climb", caption: "A vine writes its way up a metasequoia, leaf by leaf.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08067", file: "gongqing/DSC08067.jpg", title: "Pink Company", caption: "Dianthus gathers in loose crowds along the flowerbed.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08070", file: "gongqing/DSC08070.jpg", title: "The Blue Bridge", caption: "A Monet-style footbridge arcs over a pond banked with blossoms.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08085", file: "gongqing/DSC08085.jpg", title: "Volunteers", caption: "Daisies and buttercups colonize a fallen log in the half-dark.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08087", file: "gongqing/DSC08087.jpg", title: "The Border in Bloom", caption: "Salvia, dianthus and stone negotiate a corner of the garden.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08090", file: "gongqing/DSC08090.jpg", title: "The Mosaic Hut", caption: "A patchwork-tiled pavilion hides behind the azaleas.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08091", file: "gongqing/DSC08091.jpg", title: "Rustic Gate", caption: "A timber arch frames the garden like a picture within a picture.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08094", file: "gongqing/DSC08094.jpg", title: "Wooden Flowers", caption: "Painted flower sculptures bloom permanently among the real ones.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08102", file: "gongqing/DSC08102.jpg", title: "Poppy Afternoon", caption: "Poppies scatter red and gold through a meadow of blue.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08104", file: "gongqing/DSC08104.jpg", title: "The Green Vault", caption: "An avenue where the branches close into a nave.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
      { id: "DSC08115", file: "gongqing/DSC08115.jpg", title: "Interlace", caption: "Branches weave a ceiling that lets only pieces of sky through.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-04-30", camera: "Sony ILCE-7M3" },
    ],
  },
  {
    slug: "westbund", id: "SY–FILM–003",
    title: "Blue Hour on the West Bund", location: "Shanghai",
    date: "29 June 2025", medium: "Digital",
    cover: "DSC08555", previews: ["DSC08555", "DSC08516", "DSC08538"],
    description: "The Huangpu riverfront after the sun has gone but before the sky gives up — old industrial gantries, half-built towers, and a river that collects every light the city spills.",
    frames: [
      { id: "DSC08513", file: "westbund/DSC08513.jpg", title: "Under the Gantry", caption: "Floodlit columns carry an old coal conveyor over the evening crowd.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08516", file: "westbund/DSC08516.jpg", title: "Steel Lattice", caption: "The bones of the industrial riverfront, lit from within.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08524", file: "westbund/DSC08524.jpg", title: "The Arch and the Barge", caption: "A bridge draws one line across the night; a barge draws another.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08538", file: "westbund/DSC08538.jpg", title: "Tower Over Verbena", caption: "A lit high-rise floats above a field of purple blooms gone dark.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08541", file: "westbund/DSC08541.jpg", title: "Two Grids", caption: "Twin towers switch on, window by window, above the curved roof below.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08545", file: "westbund/DSC08545.jpg", title: "The Glass Dome", caption: "A glowing dome leans against a wall of windows at blue hour.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08553", file: "westbund/DSC08553.jpg", title: "Promenade Lights", caption: "The walkway lamps come on while the cranes keep working the skyline.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08555", file: "westbund/DSC08555.jpg", title: "The River Collects", caption: "Every lamp on the promenade files its reflection with the Huangpu.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08557", file: "westbund/DSC08557.jpg", title: "Skyline in Progress", caption: "Tower cranes and unfinished floors, silhouetted against the last light.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08558", file: "westbund/DSC08558.jpg", title: "Black Water", caption: "Nothing but the river, keeping a little of the light for itself.", width: 1200, height: 675, smallWidth: 480, fullWidth: 1600, date: "2025-06-29", camera: "Sony ILCE-7M3" },
      { id: "DSC08561", file: "westbund/DSC08561.jpg", title: "Night Berth", caption: "A ship rests at the floodlit pier edge, engines quiet.", width: 1200, height: 2133, smallWidth: 270, fullWidth: 900, date: "2025-06-29", camera: "Sony ILCE-7M3" },
    ],
  },
  {
    slug: "moments", id: "SY–FILM–004",
    title: "Field Notes", location: "",
    date: "April 2024 – March 2025", medium: "Digital",
    cover: "DSC07749", previews: ["DSC07749", "DSC00059", "DSC09166"],
    description: "Not every photograph belongs to a trip. Doves on stone ledges, an egret working the shallows, a train sliding out of the hills — frames collected one at a time, wherever they happened.",
    frames: [
      { id: "DSC00052", file: "moments/DSC00052.jpg", title: "Through the Fence", caption: "A spotted dove holds its ledge, indifferent to the iron between us.", width: 1200, height: 1801, smallWidth: 320, fullWidth: 1066, date: "2024-10-07", camera: "Sony ILCE-7M3" },
      { id: "DSC00059", file: "moments/DSC00059.jpg", title: "Portrait of a Dove", caption: "Close enough to count the pearls on its collar.", width: 1200, height: 1801, smallWidth: 320, fullWidth: 1066, date: "2024-10-07", camera: "Sony ILCE-7M3" },
      { id: "DSC04414", file: "moments/DSC04414.jpg", title: "At the Column’s Foot", caption: "A dove settles into the warm corner where stone meets stone.", width: 1200, height: 800, smallWidth: 480, fullWidth: 1600, date: "2025-01-04", camera: "Sony ILCE-7M3" },
      { id: "DSC07677", file: "moments/DSC07677.jpg", title: "Bulbul in the Magnolia", caption: "A light-vented bulbul surveys its territory of green.", width: 1200, height: 801, smallWidth: 480, fullWidth: 1600, date: "2024-05-02", camera: "Sony ILCE-6000" },
      { id: "DSC07709", file: "moments/DSC07709.jpg", title: "Full Tilt", caption: "A friend, a lawn, and no reason at all to walk.", width: 1200, height: 695, smallWidth: 480, fullWidth: 1600, date: "2025-03-23", camera: "Sony ILCE-7M3" },
      { id: "DSC07746", file: "moments/DSC07746.jpg", title: "The Egret’s Shift", caption: "An egret works the shallows while the paddle boats wait for weekend.", width: 1200, height: 797, smallWidth: 480, fullWidth: 1600, date: "2024-05-02", camera: "Sony ILCE-6000" },
      { id: "DSC07749", file: "moments/DSC07749.jpg", title: "White Over Brown Water", caption: "The same egret, leaving — all wing and intention.", width: 1200, height: 801, smallWidth: 480, fullWidth: 1600, date: "2024-05-02", camera: "Sony ILCE-6000" },
      { id: "DSC09166", file: "moments/DSC09166.jpg", title: "Out of the Hills", caption: "A metro train leans into the curve with mountains for a backdrop.", width: 1200, height: 801, smallWidth: 480, fullWidth: 1600, date: "2024-04-01", camera: "Sony ILCE-6000" },
      { id: "DSC09274", file: "moments/DSC09274.jpg", title: "Harbor Front", caption: "Speedboats, yachts and a skyline stacked against a hard blue sky.", width: 1200, height: 801, smallWidth: 480, fullWidth: 1600, date: "2024-04-01", camera: "Sony ILCE-6000" },
      { id: "DSC09547", file: "moments/DSC09547.jpg", title: "The Pylon", caption: "Power lines fan across a storm sky, in black and white.", width: 1200, height: 801, smallWidth: 480, fullWidth: 1600, date: "2024-04-20", camera: "Sony ILCE-6000" },
    ],
  },
];

const framesById = new Map();
for (const roll of rolls) {
  roll.frames.forEach((frame, index) => framesById.set(frame.id, { ...frame, roll, number: index + 1 }));
}
export const frames = [...framesById.values()];
export const frameById = id => framesById.get(id);

export const original = frame => siteURL('assets/photos/' + frame.file);
export const thumbnail = frame => siteURL('assets/thumbs/' + frame.file.replace(/\.jpe?g$/i, '.webp'));
export const smallPhoto = frame => siteURL('assets/archive-small/' + frame.file.replace(/\.jpe?g$/i, '.webp'));

export function photoAsset(frame, sizes = '(max-width: 650px) 46vw, 25vw', addOriginal = false) {
  const variants = [`${thumbnail(frame)} ${frame.width}w`];
  if (frame.smallWidth && frame.smallWidth < frame.width) variants.unshift(`${smallPhoto(frame)} ${frame.smallWidth}w`);
  if (addOriginal && frame.fullWidth > frame.width) variants.push(`${original(frame)} ${frame.fullWidth}w`);
  return {
    src: thumbnail(frame), width: frame.width, height: frame.height,
    alt: frame.alt || frame.caption || frame.title,
    sources: { srcset: variants.join(', '), sizes },
  };
}
