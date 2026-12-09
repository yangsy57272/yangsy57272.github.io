// Layout tuple: [center x %, center y %, width %, aspect ratio, rotation degrees, layer].
export const deskObjects = [
  {
    id: 'notebook', name: 'Mathematics notebook', annotation: 'Open the notebook', imprint: 'No three in a line',
    desktop: [48, 41, 25, 0.82, -12, 5], mobile: [50, 44, 39, 0.84, -9, 5],
    art: 'notebook', action: 'notebook', souvenir: 'workbench-stamp',
    diagram: { src: 'assets/evidence/no-three-grid-transform.jpg', width: 1200, height: 736, alt: 'Grid transformations from the No Three in a Line research paper' },
    links: [{ text: 'No three in a line', href: 'index.html#no-three' }, { text: 'Read the paper (PDF)', href: 'assets/No-Three-In-Line.pdf' }],
  },
  {
    id: 'prints', name: 'Photographic prints', annotation: 'Pick up the prints',
    desktop: [62, 72, 23, 1.25, 9, 7], mobile: [68, 73, 42, 1.2, 11, 7],
    art: 'prints', action: 'prints', frames: ['DSC07053', 'DSC08102', 'DSC08555'],
  },
  {
    id: 'camera', name: 'Camera', annotation: 'Enter The Film Archive',
    desktop: [16, 39, 25, 1.55, -9, 6], mobile: [27, 19, 46, 1.55, -7, 6],
    art: 'camera', action: 'camera', href: 'photography.html', frames: ['DSC07053'],
  },
  {
    id: 'workbench', name: 'Laptop', annotation: 'Open the workbench',
    desktop: [83, 32, 26, 1.48, 8, 4], mobile: [75, 19, 41, 1.38, 9, 4],
    art: 'laptop', action: 'workbench', souvenir: 'workbench-stamp',
    links: [
      { text: 'ScentSense · computer vision and hardware', href: 'activity-film.html#scentsense' },
      { text: 'Greenvolt · wave-powered monitoring', href: 'activity-film.html#greenvolt' },
      { text: 'ClearPath · the design and prototype', href: 'activity-film.html#clearpath' },
      { text: 'GitHub', href: 'https://github.com/yangsy57272' },
    ],
  },
  {
    id: 'robotics', name: 'IronPulse photographs', annotation: 'See the build season', imprint: 'IronPulse · 10541',
    desktop: [87, 69, 14, 0.76, -11, 6], mobile: [82, 46, 22, 0.75, 7, 6],
    art: 'robotics', action: 'robotics',
    photos: [
      { src: 'assets/evidence/admission/frc-robot.jpg', width: 540, height: 960, alt: 'Team 10541’s robot in the pit' },
      { src: 'assets/evidence/admission/frc-trophies.jpg', width: 540, height: 960, alt: 'FRC trophies under blue event lighting' },
    ],
    links: [{ text: 'IronPulse in the activity journal', href: 'activity-film.html#ironpulse' }, { text: 'More photographs from the build season', href: 'index.html#frc-evidence' }],
  },
  {
    id: 'record', name: 'Record', annotation: 'Find the songbook',
    desktop: [17, 76, 17, 1, 13, 3], mobile: [25, 77, 31, 1, -10, 3],
    art: 'record', action: 'music', href: '#music',
  },
  {
    id: 'flower', name: 'Red paper flower', annotation: 'Read the flower’s story',
    desktop: [31, 71, 13, 1, 18, 8], mobile: [17, 49, 23, 1, -15, 8],
    art: 'flower', action: 'flower', symbol: 'memory-flower',
  },
  {
    id: 'envelope', name: 'Envelope under the notebook', annotation: 'Open the envelope',
    desktop: [43, 69, 19, 1.55, -8, 2], mobile: [48, 58, 31, 1.55, 5, 2],
    art: 'envelope', action: 'letter', discovery: 'desk-notebook',
  },
];
