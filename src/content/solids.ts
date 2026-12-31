import { frac, show, type Rational } from '../lib/rational';
import type { L, Skill, Vars } from './types';

/**
 * Surface area and volume, easiest shapes first. Answers with π are typed as the number in front of it
 * (V = kπ), because the keypad has no π key. A few questions use π = 22/7, as Indian textbooks do.
 */

const UNIT: L = { en: 'Surface area and volume', es: 'Área de la superficie y volumen', ta: 'புறப்பரப்பும் கன அளவும்' };

const R = (x: number) => frac(x);
const n = (v: Vars, k: string) => Number(v[k]);
/** Wrong answers for live games, one number each. */
const wrong = (...xs: number[]): Rational[][] => xs.filter((x) => Number.isInteger(x) && x > 0).map((x) => [R(x)]);
const showPi = ([a]: Rational[]) => (a.d === 1 ? `${show(a)}π` : `${show(R(a.n))}π/${a.d}`);

export const solidSkills: Skill[] = [
  {
    id: 'solid-cube',
    unit: UNIT,
    title: { en: 'Cube', es: 'Cubo', ta: 'கனசதுரம்' },
    summary: {
      en: 'Volume and surface area of a cube.',
      es: 'Volumen y área de la superficie de un cubo.',
      ta: 'கனசதுரத்தின் கன அளவு, புறப்பரப்பு.',
    },
    prereqs: [],
    lesson: {
      figure: { shape: 'cube', labels: { s: 's' } },
      body: {
        en: 'Volume (V) is how much space is inside a shape. We measure it in cubes, like cm³. Surface area (SA) is how much paper you need to cover the whole outside. We measure it in squares, like cm².\nA cube has all its sides the same length, s. For the volume, multiply length × width × height:\nV = s × s × s = s³\nA cube has 6 faces, and each face is a square with area s × s. So:\nSA = 6 × s²',
        es: 'El volumen (V) es cuánto espacio hay dentro de una figura. Se mide en cubos, como cm³. El área de la superficie (SA) es cuánto papel necesitas para cubrir todo el exterior. Se mide en cuadrados, como cm².\nEn un cubo todos los lados miden lo mismo, s. Para el volumen, multiplica largo × ancho × alto:\nV = s × s × s = s³\nUn cubo tiene 6 caras, y cada cara es un cuadrado de área s × s. Entonces:\nSA = 6 × s²',
        ta: 'கன அளவு (V) என்றால் ஒரு வடிவத்துக்கு உள்ளே எவ்வளவு இடம் இருக்கிறது என்பது. அதை செ.மீ.³ மாதிரி அளக்கிறோம். புறப்பரப்பு (SA) என்றால் வெளிப்பக்கம் முழுவதையும் மூட எவ்வளவு காகிதம் வேண்டும் என்பது. அதை செ.மீ.² மாதிரி அளக்கிறோம்.\nகனசதுரத்தில் எல்லாப் பக்கமும் ஒரே நீளம், s. கன அளவுக்கு நீளம் × அகலம் × உயரம் பெருக்குங்கள்:\nV = s × s × s = s³\nகனசதுரத்துக்கு 6 முகங்கள். ஒவ்வொரு முகமும் ஒரு சதுரம், அதன் பரப்பு s × s. அதனால்:\nSA = 6 × s²',
      },
      example: {
        en: 'A cube has sides of 5 cm.\nV = 5 × 5 × 5 = 125\nThe volume is 125 cm³.\nOne face: 5 × 5 = 25\nSA = 6 × 25 = 150\nThe surface area is 150 cm².',
        es: 'Un cubo tiene lados de 5 cm.\nV = 5 × 5 × 5 = 125\nEl volumen es 125 cm³.\nUna cara: 5 × 5 = 25\nSA = 6 × 25 = 150\nEl área de la superficie es 150 cm².',
        ta: 'ஒரு கனசதுரத்தின் பக்கம் 5 செ.மீ.\nV = 5 × 5 × 5 = 125\nகன அளவு 125 செ.மீ.³.\nஒரு முகம்: 5 × 5 = 25\nSA = 6 × 25 = 150\nபுறப்பரப்பு 150 செ.மீ.².',
      },
    },
    teacherNotes: [
      'Bring a box or a dice. Count the 6 faces together before giving the formula.',
      'Common mistake: s³ worked out as 3 × s (5³ = 15).',
      'Common mistake: mixing up the two. Volume fills the inside (cm³). Surface area covers the outside (cm²).',
    ],
    templates: [
      {
        id: 'cube-basic',
        fields: ['V'],
        figure: (v) => ({ shape: 'cube', labels: { s: v.s } }),
        gen(r) {
          const s = r.int(2, 10);
          return { vars: { s, sq: s * s, V: s ** 3 }, answer: R(s ** 3) };
        },
        prompt: {
          en: 'A cube has sides of {s} cm. Find its volume in cm³:\nV = s³',
          es: 'Un cubo tiene lados de {s} cm. Halla su volumen en cm³:\nV = s³',
          ta: 'ஒரு கனசதுரத்தின் பக்கம் {s} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = s³',
        },
        hint: {
          en: 's³ means s × s × s. Here that is {s} × {s} × {s}.',
          es: 's³ significa s × s × s. Aquí es {s} × {s} × {s}.',
          ta: 's³ என்றால் s × s × s. இங்கே அது {s} × {s} × {s}.',
        },
        solution: { en: 'V = {s} × {s} × {s}\nV = {sq} × {s}\nV = {V}' },
        mistakes: (v) => wrong(3 * n(v, 's'), 6 * n(v, 'sq'), n(v, 'sq')),
      },
      {
        id: 'cube-surface',
        fields: ['SA'],
        figure: (v) => ({ shape: 'cube', labels: { s: v.s } }),
        gen(r) {
          const s = r.int(2, 12);
          return { vars: { s, sq: s * s, S: 6 * s * s }, answer: R(6 * s * s) };
        },
        prompt: {
          en: 'A cube has sides of {s} cm. Find its surface area in cm²:\nSA = 6 × s²',
          es: 'Un cubo tiene lados de {s} cm. Halla el área de su superficie en cm²:\nSA = 6 × s²',
          ta: 'ஒரு கனசதுரத்தின் பக்கம் {s} செ.மீ. அதன் புறப்பரப்பை செ.மீ.²-இல் கண்டுபிடியுங்கள்:\nSA = 6 × s²',
        },
        hint: {
          en: 'First find the area of one face: {s} × {s}. A cube has 6 faces like that.',
          es: 'Primero halla el área de una cara: {s} × {s}. Un cubo tiene 6 caras así.',
          ta: 'முதலில் ஒரு முகத்தின் பரப்பு: {s} × {s}. கனசதுரத்துக்கு அப்படி 6 முகங்கள்.',
        },
        solution: { en: 'SA = 6 × {s} × {s}\nSA = 6 × {sq}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 's') ** 3, 4 * n(v, 'sq'), n(v, 'sq')),
      },
      {
        id: 'cube-gift',
        fields: ['SA'],
        figure: (v) => ({ shape: 'cube', labels: { s: v.s } }),
        gen(r) {
          const s = r.int(5, 20);
          return { vars: { s, sq: s * s, S: 6 * s * s }, answer: R(6 * s * s) };
        },
        prompt: {
          en: 'A gift box is a cube with sides of {s} cm. You want to cover all of the outside with paper, with no overlap. How many cm² of paper do you need?',
          es: 'Una caja de regalo es un cubo con lados de {s} cm. Quieres cubrir todo el exterior con papel, sin que se superponga. ¿Cuántos cm² de papel necesitas?',
          ta: 'ஒரு பரிசுப் பெட்டி கனசதுர வடிவில் இருக்கிறது. அதன் பக்கம் {s} செ.மீ. வெளிப்பக்கம் முழுவதும் காகிதம் ஒட்ட வேண்டும், ஒன்றின் மேல் ஒன்று வராமல். எத்தனை செ.மீ.² காகிதம் வேண்டும்?',
        },
        hint: {
          en: 'Covering the outside means surface area. Find the area of one face, then multiply by 6.',
          es: 'Cubrir el exterior es el área de la superficie. Halla el área de una cara y multiplica por 6.',
          ta: 'வெளிப்பக்கத்தை மூடுவது என்றால் புறப்பரப்பு. ஒரு முகத்தின் பரப்பைக் கண்டுபிடித்து, 6-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'SA = 6 × {s} × {s}\nSA = 6 × {sq}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 's') ** 3, 4 * n(v, 'sq'), n(v, 'sq')),
      },
      {
        id: 'cube-tank',
        fields: ['L'],
        figure: (v) => ({ shape: 'cube', labels: { s: v.s } }),
        gen(r) {
          const s = r.int(2, 6);
          return { vars: { s, V: s ** 3, a: 1000 * s ** 3 }, answer: R(1000 * s ** 3) };
        },
        prompt: {
          en: 'A water tank is a cube with sides of {s} metres. 1 m³ holds 1000 litres. How many litres does the full tank hold?',
          es: 'Un tanque de agua es un cubo con lados de {s} metros. En 1 m³ caben 1000 litros. ¿Cuántos litros caben en el tanque lleno?',
          ta: 'ஒரு தண்ணீர்த் தொட்டி கனசதுர வடிவில் இருக்கிறது. அதன் பக்கம் {s} மீட்டர். 1 மீ.³-இல் 1000 லிட்டர் பிடிக்கும். தொட்டி நிறைய எத்தனை லிட்டர் பிடிக்கும்?',
        },
        hint: {
          en: 'Water fills the inside, so find the volume in m³ first. Then multiply by 1000.',
          es: 'El agua llena el interior, así que primero halla el volumen en m³. Luego multiplica por 1000.',
          ta: 'தண்ணீர் உள்ளே நிரம்பும். அதனால் முதலில் கன அளவை மீ.³-இல் கண்டுபிடியுங்கள். பிறகு 1000-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'V = {s} × {s} × {s} = {V}\nL = {V} × 1000\nL = {a}' },
        mistakes: (v) => wrong(n(v, 'V'), 6000 * n(v, 's') ** 2, 3000 * n(v, 's')),
      },
      {
        id: 'cube-side-volume',
        fields: ['s'],
        figure: () => ({ shape: 'cube', labels: { s: '?' } }),
        gen(r) {
          const s = r.int(2, 10);
          return { vars: { s, V: s ** 3 }, answer: R(s) };
        },
        prompt: {
          en: 'A cube has a volume of {V} cm³. How long is each side, in cm?',
          es: 'Un cubo tiene un volumen de {V} cm³. ¿Cuánto mide cada lado, en cm?',
          ta: 'ஒரு கனசதுரத்தின் கன அளவு {V} செ.மீ.³. ஒவ்வொரு பக்கமும் எத்தனை செ.மீ.?',
        },
        hint: {
          en: 'Which number, used three times (s × s × s), gives {V}? Try some small numbers.',
          es: '¿Qué número, usado tres veces (s × s × s), da {V}? Prueba números pequeños.',
          ta: 'எந்த எண்ணை மூன்று முறை பெருக்கினால் (s × s × s) {V} வரும்? சிறிய எண்களை முயற்சி செய்யுங்கள்.',
        },
        solution: { en: 's × s × s = {V}\n{s} × {s} × {s} = {V}\ns = {s}' },
        mistakes: (v) => wrong(n(v, 'V') / 3, n(v, 'V') / 6, n(v, 's') + 1, n(v, 's') - 1, n(v, 's') + 2),
      },
      {
        id: 'cube-side-surface',
        fields: ['s'],
        figure: () => ({ shape: 'cube', labels: { s: '?' } }),
        gen(r) {
          const s = r.int(2, 12);
          return { vars: { s, sq: s * s, S: 6 * s * s }, answer: R(s) };
        },
        prompt: {
          en: 'A cube has a surface area of {S} cm². How long is each side, in cm?',
          es: 'El área de la superficie de un cubo es {S} cm². ¿Cuánto mide cada lado, en cm?',
          ta: 'ஒரு கனசதுரத்தின் புறப்பரப்பு {S} செ.மீ.². ஒவ்வொரு பக்கமும் எத்தனை செ.மீ.?',
        },
        hint: {
          en: 'Divide {S} by 6 to get the area of one face. Then find which number times itself gives that area.',
          es: 'Divide {S} entre 6 para obtener el área de una cara. Luego busca qué número por sí mismo da esa área.',
          ta: '{S}-ஐ 6-ஆல் வகுத்தால் ஒரு முகத்தின் பரப்பு வரும். பிறகு எந்த எண்ணை அதாலேயே பெருக்கினால் அந்தப் பரப்பு வரும் என்று பாருங்கள்.',
        },
        solution: { en: '6 × s² = {S}\ns² = {S} ÷ 6 = {sq}\ns = √{sq}\ns = {s}' },
        mistakes: (v) => wrong(n(v, 'sq'), n(v, 's') + 1, 6 * n(v, 's'), n(v, 's') + 2),
      },
    ],
  },
  {
    id: 'solid-sphere',
    unit: UNIT,
    title: { en: 'Sphere', es: 'Esfera', ta: 'கோளம்' },
    summary: {
      en: 'Volume and surface area of a ball.',
      es: 'Volumen y área de la superficie de una bola.',
      ta: 'பந்து வடிவத்தின் கன அளவு, புறப்பரப்பு.',
    },
    prereqs: [],
    lesson: {
      figure: { shape: 'sphere', labels: { r: 'r' } },
      body: {
        en: 'A sphere is a perfectly round ball. You only need one number: the radius r, from the center to the outside.\nSA = 4 × π × r²\nV = 4/3 × π × r³\nπ is a number, about 3.14 or 22/7. Often we leave π in the answer, like 36π. Then you only work out the number in front of π. If you are given the diameter (all the way across), halve it first to get the radius.',
        es: 'Una esfera es una bola perfectamente redonda. Solo necesitas un número: el radio r, del centro al exterior.\nSA = 4 × π × r²\nV = 4/3 × π × r³\nπ es un número, más o menos 3.14 o 22/7. Muchas veces dejamos π en la respuesta, como 36π. Así solo calculas el número delante de π. Si te dan el diámetro (de lado a lado), primero divídelo entre 2 para obtener el radio.',
        ta: 'கோளம் என்பது முழுவதும் உருண்டையான பந்து வடிவம். ஒரே ஒரு எண் போதும்: ஆரம் r, மையத்திலிருந்து வெளிப்பக்கம் வரை உள்ள தூரம்.\nSA = 4 × π × r²\nV = 4/3 × π × r³\nπ ஒரு எண், சுமார் 3.14 அல்லது 22/7. பல நேரம் π-ஐ விடையில் அப்படியே விடுவோம், 36π மாதிரி. அப்போது π-க்கு முன்னால் உள்ள எண்ணை மட்டும் கண்டுபிடித்தால் போதும். விட்டம் (ஒரு பக்கத்திலிருந்து மறு பக்கம் வரை) கொடுத்தால், முதலில் அதை 2-ஆல் வகுத்து ஆரத்தைக் கண்டுபிடியுங்கள்.',
      },
      example: {
        en: 'A sphere has a radius of 3 cm.\nSA = 4 × π × 3²\nSA = 4 × 9 × π = 36π\nThe surface area is 36π cm².\nV = 4/3 × π × 3³\nV = 4/3 × 27 × π = 36π\nThe volume is 36π cm³. (With radius 3 the two numbers happen to match.)',
        es: 'Una esfera tiene un radio de 3 cm.\nSA = 4 × π × 3²\nSA = 4 × 9 × π = 36π\nEl área de la superficie es 36π cm².\nV = 4/3 × π × 3³\nV = 4/3 × 27 × π = 36π\nEl volumen es 36π cm³. (Con radio 3 los dos números coinciden por casualidad.)',
        ta: 'ஒரு கோளத்தின் ஆரம் 3 செ.மீ.\nSA = 4 × π × 3²\nSA = 4 × 9 × π = 36π\nபுறப்பரப்பு 36π செ.மீ.².\nV = 4/3 × π × 3³\nV = 4/3 × 27 × π = 36π\nகன அளவு 36π செ.மீ.³. (ஆரம் 3 என்பதால் மட்டும் இரண்டு எண்ணும் ஒன்றாக வந்தது.)',
      },
    },
    teacherNotes: [
      'Students type only the number in front of π. For 36π they type 36.',
      'Common mistake: using the diameter as the radius.',
      'Common mistake: squaring instead of cubing in the volume formula. Volume is cm³, so the radius is cubed.',
      'For 4/3 × 27: divide by 3 first (27 ÷ 3 = 9), then multiply by 4.',
    ],
    templates: [
      {
        id: 'sphere-basic',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'sphere', labels: { r: v.r } }),
        gen(r) {
          const x = r.int(2, 12);
          return { vars: { r: x, sq: x * x, k: 4 * x * x }, answer: R(4 * x * x) };
        },
        prompt: {
          en: 'A sphere has a radius of {r} cm. Its surface area is 4 × π × r². Leave π in the answer and find k:\nSA = kπ',
          es: 'Una esfera tiene un radio de {r} cm. El área de su superficie es 4 × π × r². Deja π en la respuesta y halla k:\nSA = kπ',
          ta: 'ஒரு கோளத்தின் ஆரம் {r} செ.மீ. அதன் புறப்பரப்பு 4 × π × r². π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nSA = kπ',
        },
        hint: {
          en: 'Work out everything except π: 4 × {r} × {r}.',
          es: 'Calcula todo menos π: 4 × {r} × {r}.',
          ta: 'π தவிர மற்றதைக் கணக்கிடுங்கள்: 4 × {r} × {r}.',
        },
        solution: { en: 'SA = 4 × π × {r}²\nSA = 4 × {sq} × π\nSA = {k}π' },
        mistakes: (v) => wrong(n(v, 'sq'), 8 * n(v, 'r'), 2 * n(v, 'sq')),
      },
      {
        id: 'sphere-volume',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'sphere', labels: { r: v.r } }),
        gen(r) {
          const x = r.pick([3, 6, 9, 12]);
          return { vars: { r: x, cu: x ** 3, third: x ** 3 / 3, k: (4 * x ** 3) / 3 }, answer: R((4 * x ** 3) / 3) };
        },
        prompt: {
          en: 'A sphere has a radius of {r} cm. Its volume is 4/3 × π × r³. Leave π in the answer and find k:\nV = kπ',
          es: 'Una esfera tiene un radio de {r} cm. Su volumen es 4/3 × π × r³. Deja π en la respuesta y halla k:\nV = kπ',
          ta: 'ஒரு கோளத்தின் ஆரம் {r} செ.மீ. அதன் கன அளவு 4/3 × π × r³. π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nV = kπ',
        },
        hint: {
          en: 'First {r} × {r} × {r}. Then divide by 3 and multiply by 4.',
          es: 'Primero {r} × {r} × {r}. Luego divide entre 3 y multiplica por 4.',
          ta: 'முதலில் {r} × {r} × {r}. பிறகு 3-ஆல் வகுத்து, 4-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'V = 4/3 × π × {r}³\nV = 4/3 × {cu} × π\n{cu} ÷ 3 = {third}\nV = 4 × {third} × π\nV = {k}π' },
        mistakes: (v) => wrong(4 * n(v, 'cu'), n(v, 'cu'), n(v, 'third'), 4 * n(v, 'r') ** 2),
      },
      {
        id: 'sphere-ball',
        fields: ['SA'],
        figure: (v) => ({ shape: 'sphere', labels: { r: v.r } }),
        gen(r) {
          const x = r.pick([7, 14, 21]);
          return { vars: { r: x, sq: x * x, part: (22 * x * x) / 7, S: (88 * x * x) / 7 }, answer: R((88 * x * x) / 7) };
        },
        prompt: {
          en: 'A round ball has a radius of {r} cm. You want to paint all of the outside. How many cm² is that? Use π = 22/7.',
          es: 'Una pelota redonda tiene un radio de {r} cm. Quieres pintar todo el exterior. ¿Cuántos cm² son? Usa π = 22/7.',
          ta: 'ஒரு பந்தின் ஆரம் {r} செ.மீ. அதன் வெளிப்பக்கம் முழுவதும் வண்ணம் பூச வேண்டும். அது எத்தனை செ.மீ.²? π = 22/7 என்று எடுத்துக்கொள்ளுங்கள்.',
        },
        hint: {
          en: 'Painting the outside means surface area: 4 × π × r². Here that is 4 × 22/7 × {r} × {r}. Divide one {r} by 7 first.',
          es: 'Pintar el exterior es el área de la superficie: 4 × π × r². Aquí es 4 × 22/7 × {r} × {r}. Divide primero un {r} entre 7.',
          ta: 'வெளிப்பக்கம் வண்ணம் பூசுவது என்றால் புறப்பரப்பு: 4 × π × r². இங்கே 4 × 22/7 × {r} × {r}. முதலில் ஒரு {r}-ஐ 7-ஆல் வகுங்கள்.',
        },
        solution: { en: 'SA = 4 × 22/7 × {r}²\nSA = 4 × 22/7 × {sq}\n22/7 × {sq} = {part}\nSA = 4 × {part}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 'part'), 2 * n(v, 'part'), 4 * n(v, 'sq')),
      },
      {
        id: 'sphere-diameter',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'sphere', labels: { d: v.d } }),
        gen(r) {
          const x = r.pick([3, 6, 9]);
          return { vars: { d: 2 * x, r: x, cu: x ** 3, k: (4 * x ** 3) / 3 }, answer: R((4 * x ** 3) / 3) };
        },
        prompt: {
          en: 'A sphere has a diameter of {d} cm. Find its volume in cm³. Leave π in the answer and find k:\nV = kπ',
          es: 'Una esfera tiene un diámetro de {d} cm. Halla su volumen en cm³. Deja π en la respuesta y halla k:\nV = kπ',
          ta: 'ஒரு கோளத்தின் விட்டம் {d} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள். π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nV = kπ',
        },
        hint: {
          en: 'The radius is half of the diameter: {d} ÷ 2. Then use V = 4/3 × π × r³.',
          es: 'El radio es la mitad del diámetro: {d} ÷ 2. Luego usa V = 4/3 × π × r³.',
          ta: 'ஆரம் என்பது விட்டத்தில் பாதி: {d} ÷ 2. பிறகு V = 4/3 × π × r³ பயன்படுத்துங்கள்.',
        },
        solution: { en: 'r = {d} ÷ 2 = {r}\nV = 4/3 × π × {r}³\nV = 4/3 × {cu} × π\nV = {k}π' },
        mistakes: (v) => wrong((4 * n(v, 'd') ** 3) / 3, n(v, 'cu'), 4 * n(v, 'r') ** 2, 4 * n(v, 'cu')),
      },
      {
        id: 'sphere-radius',
        fields: ['r'],
        figure: () => ({ shape: 'sphere', labels: { r: '?' } }),
        gen(r) {
          const x = r.int(2, 12);
          return { vars: { r: x, sq: x * x, k: 4 * x * x }, answer: R(x) };
        },
        prompt: {
          en: 'A sphere has a surface area of {k}π cm². What is its radius, in cm?',
          es: 'El área de la superficie de una esfera es {k}π cm². ¿Cuál es su radio, en cm?',
          ta: 'ஒரு கோளத்தின் புறப்பரப்பு {k}π செ.மீ.². அதன் ஆரம் எத்தனை செ.மீ.?',
        },
        hint: {
          en: '4 × π × r² = {k}π. Both sides have π, so 4 × r² = {k}. Divide by 4, then take the square root.',
          es: '4 × π × r² = {k}π. Los dos lados tienen π, así que 4 × r² = {k}. Divide entre 4 y luego saca la raíz cuadrada.',
          ta: '4 × π × r² = {k}π. இரண்டு பக்கமும் π இருப்பதால் 4 × r² = {k}. 4-ஆல் வகுத்து, பிறகு வர்க்கமூலம் எடுங்கள்.',
        },
        solution: { en: '4 × r² = {k}\nr² = {k} ÷ 4 = {sq}\nr = √{sq}\nr = {r}' },
        mistakes: (v) => wrong(2 * n(v, 'r'), n(v, 'sq'), n(v, 'r') + 1, n(v, 'r') + 2),
      },
      {
        id: 'sphere-fraction',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'sphere', labels: { r: v.r } }),
        gen(r) {
          const x = r.pick([1, 2, 4, 5, 7, 8, 10]);
          return { vars: { r: x, cu: x ** 3, top: 4 * x ** 3 }, answer: frac(4 * x ** 3, 3) };
        },
        prompt: {
          en: 'A sphere has a radius of {r} cm. Find its volume in cm³. Leave π in the answer and enter k as a fraction or decimal:\nV = kπ',
          es: 'Una esfera tiene un radio de {r} cm. Halla su volumen en cm³. Deja π en la respuesta y escribe k como fracción o decimal:\nV = kπ',
          ta: 'ஒரு கோளத்தின் ஆரம் {r} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள். π-ஐ அப்படியே விட்டு, k-ஐ பின்னமாகவோ தசமமாகவோ எழுதுங்கள்:\nV = kπ',
        },
        hint: {
          en: 'V = 4/3 × π × r³. Work out 4 × {r} × {r} × {r}. That goes on top, and 3 goes on the bottom.',
          es: 'V = 4/3 × π × r³. Calcula 4 × {r} × {r} × {r}. Eso va arriba, y 3 va abajo.',
          ta: 'V = 4/3 × π × r³. 4 × {r} × {r} × {r} கணக்கிடுங்கள். அது மேலே வரும், 3 கீழே வரும்.',
        },
        solution: { en: 'V = 4/3 × π × {r}³\nV = 4/3 × {cu} × π\nV = {top}/3 × π' },
        mistakes: (v) => [[frac(n(v, 'cu'), 3)], [R(n(v, 'top'))], [frac(4 * n(v, 'r') ** 2, 3)], [frac(3 * n(v, 'cu'), 4)]],
      },
    ],
  },
  {
    id: 'solid-box',
    unit: UNIT,
    title: { en: 'Rectangular prism (box)', es: 'Prisma rectangular (caja)', ta: 'கனச்செவ்வகம் (பெட்டி வடிவம்)' },
    summary: {
      en: 'Boxes, rooms and tanks.',
      es: 'Cajas, cuartos y tanques.',
      ta: 'பெட்டி, அறை, தொட்டி.',
    },
    prereqs: ['solid-cube'],
    lesson: {
      figure: { shape: 'box', labels: { l: 'l', w: 'w', h: 'h' } },
      body: {
        en: 'A rectangular prism is a box shape. It has a length l, a width w and a height h. Some books call it a cuboid.\nV = l × w × h\nIt has 6 faces, in 3 matching pairs: top and bottom (l × w), front and back (l × h), left and right (w × h). Add one of each, then double it:\nSA = 2 × (lw + lh + wh)',
        es: 'Un prisma rectangular tiene forma de caja. Tiene un largo l, un ancho w y una altura h.\nV = l × w × h\nTiene 6 caras, en 3 pares iguales: arriba y abajo (l × w), delante y detrás (l × h), izquierda y derecha (w × h). Suma una de cada par y multiplica por 2:\nSA = 2 × (lw + lh + wh)',
        ta: 'கனச்செவ்வகம் என்பது பெட்டி வடிவம். அதற்கு நீளம் l, அகலம் w, உயரம் h உண்டு.\nV = l × w × h\nஅதற்கு 6 முகங்கள், 3 ஜோடிகளாக: மேல்-கீழ் (l × w), முன்-பின் (l × h), இடது-வலது (w × h). ஒவ்வொரு ஜோடியிலும் ஒன்றை எடுத்துக் கூட்டுங்கள். பிறகு 2-ஆல் பெருக்குங்கள்:\nSA = 2 × (lw + lh + wh)',
      },
      example: {
        en: 'A box is 5 cm long, 3 cm wide and 2 cm high.\nV = 5 × 3 × 2 = 30\nThe volume is 30 cm³.\nTop: 5 × 3 = 15\nFront: 5 × 2 = 10\nSide: 3 × 2 = 6\nSA = 2 × (15 + 10 + 6)\nSA = 2 × 31 = 62\nThe surface area is 62 cm².',
        es: 'Una caja mide 5 cm de largo, 3 cm de ancho y 2 cm de alto.\nV = 5 × 3 × 2 = 30\nEl volumen es 30 cm³.\nArriba: 5 × 3 = 15\nDelante: 5 × 2 = 10\nLado: 3 × 2 = 6\nSA = 2 × (15 + 10 + 6)\nSA = 2 × 31 = 62\nEl área de la superficie es 62 cm².',
        ta: 'ஒரு பெட்டியின் நீளம் 5 செ.மீ., அகலம் 3 செ.மீ., உயரம் 2 செ.மீ.\nV = 5 × 3 × 2 = 30\nகன அளவு 30 செ.மீ.³.\nமேல்: 5 × 3 = 15\nமுன்: 5 × 2 = 10\nபக்கவாட்டு: 3 × 2 = 6\nSA = 2 × (15 + 10 + 6)\nSA = 2 × 31 = 62\nபுறப்பரப்பு 62 செ.மீ.².',
      },
    },
    teacherNotes: [
      'In Tamil Nadu textbooks this shape is called a cuboid.',
      'Common mistake: adding only three faces and forgetting to double.',
      'Unfold a real cardboard box so they can see the three matching pairs.',
      'The walls question has no floor or ceiling, so it uses only four of the six faces.',
    ],
    templates: [
      {
        id: 'box-basic',
        fields: ['V'],
        figure: (v) => ({ shape: 'box', labels: { l: v.l, w: v.w, h: v.h } }),
        gen(r) {
          const l = r.int(5, 12);
          const w = r.int(2, l - 1);
          const h = r.int(2, 9);
          return { vars: { l, w, h, lw: l * w, lh: l * h, wh: w * h, V: l * w * h }, answer: R(l * w * h) };
        },
        prompt: {
          en: 'A box is {l} cm long, {w} cm wide and {h} cm high. Find its volume in cm³:\nV = l × w × h',
          es: 'Una caja mide {l} cm de largo, {w} cm de ancho y {h} cm de alto. Halla su volumen en cm³:\nV = l × w × h',
          ta: 'ஒரு பெட்டியின் நீளம் {l} செ.மீ., அகலம் {w} செ.மீ., உயரம் {h} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = l × w × h',
        },
        hint: {
          en: 'Multiply the three numbers. Start with {l} × {w}.',
          es: 'Multiplica los tres números. Empieza con {l} × {w}.',
          ta: 'மூன்று எண்களையும் பெருக்குங்கள். {l} × {w}-இல் தொடங்குங்கள்.',
        },
        solution: { en: 'V = {l} × {w} × {h}\nV = {lw} × {h}\nV = {V}' },
        mistakes: (v) => wrong(n(v, 'l') + n(v, 'w') + n(v, 'h'), 2 * (n(v, 'lw') + n(v, 'lh') + n(v, 'wh')), n(v, 'lw'), 2 * n(v, 'V')),
      },
      {
        id: 'box-surface',
        fields: ['SA'],
        figure: (v) => ({ shape: 'box', labels: { l: v.l, w: v.w, h: v.h } }),
        gen(r) {
          const l = r.int(4, 10);
          const w = r.int(2, l - 1);
          const h = r.int(2, 8);
          const sum = l * w + l * h + w * h;
          return { vars: { l, w, h, lw: l * w, lh: l * h, wh: w * h, sum, S: 2 * sum }, answer: R(2 * sum) };
        },
        prompt: {
          en: 'A box is {l} cm long, {w} cm wide and {h} cm high. Find its surface area in cm²:\nSA = 2 × (lw + lh + wh)',
          es: 'Una caja mide {l} cm de largo, {w} cm de ancho y {h} cm de alto. Halla el área de su superficie en cm²:\nSA = 2 × (lw + lh + wh)',
          ta: 'ஒரு பெட்டியின் நீளம் {l} செ.மீ., அகலம் {w} செ.மீ., உயரம் {h} செ.மீ. அதன் புறப்பரப்பை செ.மீ.²-இல் கண்டுபிடியுங்கள்:\nSA = 2 × (lw + lh + wh)',
        },
        hint: {
          en: 'Find three areas: {l} × {w}, {l} × {h} and {w} × {h}. Add them, then double.',
          es: 'Halla tres áreas: {l} × {w}, {l} × {h} y {w} × {h}. Súmalas y multiplica por 2.',
          ta: 'மூன்று பரப்புகள்: {l} × {w}, {l} × {h}, {w} × {h}. அவற்றைக் கூட்டி, 2-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'SA = 2 × ({lw} + {lh} + {wh})\nSA = 2 × {sum}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 'sum'), n(v, 'lw') * n(v, 'h'), 2 * (n(v, 'lw') + n(v, 'lh')), 2 * (n(v, 'lh') + n(v, 'wh'))),
      },
      {
        id: 'box-tank',
        fields: ['L'],
        figure: (v) => ({ shape: 'box', labels: { l: v.l, w: v.w, h: v.h } }),
        gen(r) {
          const a = r.int(4, 9);
          const b = r.int(2, a - 1);
          const c = r.int(2, 6);
          return { vars: { l: 10 * a, w: 10 * b, h: 10 * c, V: 1000 * a * b * c, a: a * b * c }, answer: R(a * b * c) };
        },
        prompt: {
          en: 'A fish tank is {l} cm long, {w} cm wide and {h} cm high. 1000 cm³ is 1 litre. How many litres of water fill the tank?',
          es: 'Una pecera mide {l} cm de largo, {w} cm de ancho y {h} cm de alto. 1000 cm³ es 1 litro. ¿Cuántos litros de agua llenan la pecera?',
          ta: 'ஒரு மீன் தொட்டியின் நீளம் {l} செ.மீ., அகலம் {w} செ.மீ., உயரம் {h} செ.மீ. 1000 செ.மீ.³ என்பது 1 லிட்டர். தொட்டி நிறைய எத்தனை லிட்டர் தண்ணீர் வேண்டும்?',
        },
        hint: {
          en: 'Find the volume in cm³ first: {l} × {w} × {h}. Then divide by 1000.',
          es: 'Primero halla el volumen en cm³: {l} × {w} × {h}. Luego divide entre 1000.',
          ta: 'முதலில் கன அளவு செ.மீ.³-இல்: {l} × {w} × {h}. பிறகு 1000-ஆல் வகுங்கள்.',
        },
        solution: { en: 'V = {l} × {w} × {h} = {V}\nL = {V} ÷ 1000\nL = {a}' },
        mistakes: (v) => wrong(10 * n(v, 'a'), n(v, 'V'), 100 * n(v, 'a')),
      },
      {
        id: 'box-height',
        fields: ['h'],
        figure: (v) => ({ shape: 'box', labels: { l: v.l, w: v.w, h: '?' } }),
        gen(r) {
          const l = r.int(4, 10);
          const w = r.int(2, l - 1);
          const h = r.int(2, 12);
          return { vars: { l, w, h, lw: l * w, V: l * w * h }, answer: R(h) };
        },
        prompt: {
          en: 'A box has a volume of {V} cm³. It is {l} cm long and {w} cm wide. How high is it, in cm?',
          es: 'Una caja tiene un volumen de {V} cm³. Mide {l} cm de largo y {w} cm de ancho. ¿Cuánto mide de alto, en cm?',
          ta: 'ஒரு பெட்டியின் கன அளவு {V} செ.மீ.³. நீளம் {l} செ.மீ., அகலம் {w} செ.மீ. அதன் உயரம் எத்தனை செ.மீ.?',
        },
        hint: {
          en: '{l} × {w} × h = {V}. Multiply {l} × {w}, then divide {V} by that number.',
          es: '{l} × {w} × h = {V}. Multiplica {l} × {w} y divide {V} entre ese número.',
          ta: '{l} × {w} × h = {V}. {l} × {w} பெருக்கி, {V}-ஐ அந்த எண்ணால் வகுங்கள்.',
        },
        solution: { en: '{l} × {w} × h = {V}\n{lw} × h = {V}\nh = {V} ÷ {lw}\nh = {h}' },
        mistakes: (v) => wrong(n(v, 'w') * n(v, 'h'), n(v, 'l') * n(v, 'h'), n(v, 'V') - n(v, 'lw'), n(v, 'h') + 1),
      },
      {
        id: 'box-walls',
        fields: ['A'],
        figure: (v) => ({ shape: 'box', labels: { l: v.l, w: v.w, h: v.h } }),
        gen(r) {
          const l = r.int(5, 12);
          const w = r.int(3, l - 1);
          const h = r.int(3, 5);
          return { vars: { l, w, h, lh: l * h, wh: w * h, sum: l * h + w * h, A: 2 * h * (l + w) }, answer: R(2 * h * (l + w)) };
        },
        prompt: {
          en: 'A classroom is {l} m long, {w} m wide and {h} m high. You paint the 4 walls, but not the floor or the ceiling. How many m² do you paint? (Ignore doors and windows.)',
          es: 'Un salón mide {l} m de largo, {w} m de ancho y {h} m de alto. Pintas las 4 paredes, pero no el suelo ni el techo. ¿Cuántos m² pintas? (No cuentes puertas ni ventanas.)',
          ta: 'ஒரு வகுப்பறையின் நீளம் {l} மீ., அகலம் {w} மீ., உயரம் {h} மீ. 4 சுவர்களுக்கு மட்டும் வண்ணம் பூசுகிறீர்கள். தரைக்கும் கூரைக்கும் இல்லை. எத்தனை மீ.² வண்ணம் பூச வேண்டும்? (கதவு, ஜன்னலைக் கணக்கில் எடுக்க வேண்டாம்.)',
        },
        hint: {
          en: 'Two walls are {l} × {h}. The other two are {w} × {h}. Add all four.',
          es: 'Dos paredes miden {l} × {h}. Las otras dos miden {w} × {h}. Suma las cuatro.',
          ta: 'இரண்டு சுவர்கள் {l} × {h}. மற்ற இரண்டு {w} × {h}. நான்கையும் கூட்டுங்கள்.',
        },
        solution: { en: 'A = 2 × ({lh} + {wh})\nA = 2 × {sum}\nA = {A}' },
        mistakes: (v) => wrong(n(v, 'A') + 2 * n(v, 'l') * n(v, 'w'), n(v, 'sum'), n(v, 'l') * n(v, 'w') * n(v, 'h'), n(v, 'A') + n(v, 'l') * n(v, 'w')),
      },
    ],
  },
  {
    id: 'solid-cylinder',
    unit: UNIT,
    title: { en: 'Cylinder', es: 'Cilindro', ta: 'உருளை' },
    summary: {
      en: 'Cans, drums and pipes.',
      es: 'Latas, tambores y tubos.',
      ta: 'டப்பா, டிரம், குழாய்.',
    },
    prereqs: [],
    lesson: {
      figure: { shape: 'cylinder', labels: { r: 'r', h: 'h' } },
      body: {
        en: 'A cylinder is a can shape, with a circle at the top and at the bottom. The area of one circle is π × r². For the volume, multiply the area of the circle by the height:\nV = π × r² × h\nThe outside has 3 pieces: 2 circles and a curved side. If you peel off the side and lay it flat, it is a rectangle. One side of it is h, and the other goes all the way around the circle: 2 × π × r.\nSA = 2πr² + 2πrh',
        es: 'Un cilindro tiene forma de lata, con un círculo arriba y otro abajo. El área de un círculo es π × r². Para el volumen, multiplica el área del círculo por la altura:\nV = π × r² × h\nEl exterior tiene 3 partes: 2 círculos y un lado curvo. Si despegas el lado y lo aplanas, es un rectángulo. Un lado mide h y el otro da la vuelta al círculo: 2 × π × r.\nSA = 2πr² + 2πrh',
        ta: 'உருளை என்பது டப்பா வடிவம். மேலேயும் கீழேயும் ஒரு வட்டம் இருக்கும். ஒரு வட்டத்தின் பரப்பு π × r². கன அளவுக்கு, வட்டத்தின் பரப்பை உயரத்தால் பெருக்குங்கள்:\nV = π × r² × h\nவெளிப்பக்கத்தில் 3 பகுதிகள்: 2 வட்டங்கள், ஒரு வளைந்த பக்கம். வளைந்த பக்கத்தை உரித்து விரித்தால் அது ஒரு செவ்வகம். அதன் ஒரு பக்கம் h, இன்னொரு பக்கம் வட்டத்தின் சுற்றளவு: 2 × π × r.\nSA = 2πr² + 2πrh',
      },
      example: {
        en: 'A can has a radius of 3 cm and a height of 5 cm.\nV = π × 3² × 5\nV = 9 × 5 × π = 45π\nThe volume is 45π cm³.\n2 circles: 2 × 9 × π = 18π\nCurved side: 2 × 3 × 5 × π = 30π\nSA = 18π + 30π = 48π\nThe surface area is 48π cm².',
        es: 'Una lata tiene un radio de 3 cm y una altura de 5 cm.\nV = π × 3² × 5\nV = 9 × 5 × π = 45π\nEl volumen es 45π cm³.\n2 círculos: 2 × 9 × π = 18π\nLado curvo: 2 × 3 × 5 × π = 30π\nSA = 18π + 30π = 48π\nEl área de la superficie es 48π cm².',
        ta: 'ஒரு டப்பாவின் ஆரம் 3 செ.மீ., உயரம் 5 செ.மீ.\nV = π × 3² × 5\nV = 9 × 5 × π = 45π\nகன அளவு 45π செ.மீ.³.\n2 வட்டங்கள்: 2 × 9 × π = 18π\nவளைந்த பக்கம்: 2 × 3 × 5 × π = 30π\nSA = 18π + 30π = 48π\nபுறப்பரப்பு 48π செ.மீ.².',
      },
    },
    teacherNotes: [
      'Peel the label off a can to show that the curved side is a rectangle.',
      'Students type only the number in front of π. For 45π they type 45.',
      'Common mistake: forgetting to square the radius in the volume.',
      'Common mistake: counting only one circle in the surface area.',
    ],
    templates: [
      {
        id: 'cylinder-basic',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'cylinder', labels: { r: v.r, h: v.h } }),
        gen(r) {
          const x = r.int(2, 9);
          const h = r.int(3, 12);
          return { vars: { r: x, h, sq: x * x, k: x * x * h }, answer: R(x * x * h) };
        },
        prompt: {
          en: 'A cylinder has a radius of {r} cm and a height of {h} cm. Its volume is π × r² × h. Leave π in the answer and find k:\nV = kπ',
          es: 'Un cilindro tiene un radio de {r} cm y una altura de {h} cm. Su volumen es π × r² × h. Deja π en la respuesta y halla k:\nV = kπ',
          ta: 'ஒரு உருளையின் ஆரம் {r} செ.மீ., உயரம் {h} செ.மீ. அதன் கன அளவு π × r² × h. π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nV = kπ',
        },
        hint: {
          en: 'Work out everything except π: {r} × {r} × {h}.',
          es: 'Calcula todo menos π: {r} × {r} × {h}.',
          ta: 'π தவிர மற்றதைக் கணக்கிடுங்கள்: {r} × {r} × {h}.',
        },
        solution: { en: 'V = π × {r}² × {h}\nV = {sq} × {h} × π\nV = {k}π' },
        mistakes: (v) => wrong(n(v, 'r') * n(v, 'h'), 2 * n(v, 'r') * n(v, 'h'), n(v, 'r') * n(v, 'h') ** 2, 2 * n(v, 'k')),
      },
      {
        id: 'cylinder-label',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'cylinder', labels: { r: v.r, h: v.h } }),
        gen(r) {
          const x = r.int(3, 8);
          const h = r.int(5, 15);
          return { vars: { r: x, h, two: 2 * x, k: 2 * x * h }, answer: R(2 * x * h) };
        },
        prompt: {
          en: 'A can has a radius of {r} cm and a height of {h} cm. A paper label covers only the curved side, not the top or bottom. Find the area of the label in cm². Leave π in the answer and find k:\nA = kπ',
          es: 'Una lata tiene un radio de {r} cm y una altura de {h} cm. Una etiqueta de papel cubre solo el lado curvo, no la parte de arriba ni la de abajo. Halla el área de la etiqueta en cm². Deja π en la respuesta y halla k:\nA = kπ',
          ta: 'ஒரு டப்பாவின் ஆரம் {r} செ.மீ., உயரம் {h} செ.மீ. வளைந்த பக்கத்தில் மட்டும் காகிதம் ஒட்டுகிறோம், மேலேயும் கீழேயும் இல்லை. அந்தக் காகிதத்தின் பரப்பை செ.மீ.²-இல் கண்டுபிடியுங்கள். π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nA = kπ',
        },
        hint: {
          en: 'Lay the label flat. It is a rectangle: {h} cm high, and 2 × π × {r} cm long.',
          es: 'Aplana la etiqueta. Es un rectángulo: {h} cm de alto y 2 × π × {r} cm de largo.',
          ta: 'காகிதத்தை விரித்தால் அது ஒரு செவ்வகம்: உயரம் {h} செ.மீ., நீளம் 2 × π × {r} செ.மீ.',
        },
        solution: { en: 'A = 2 × π × {r} × {h}\nA = {two} × {h} × π\nA = {k}π' },
        mistakes: (v) => wrong(n(v, 'r') * n(v, 'h'), n(v, 'r') ** 2 * n(v, 'h'), n(v, 'k') + 2 * n(v, 'r') ** 2),
      },
      {
        id: 'cylinder-surface',
        fields: ['k'],
        display: showPi,
        figure: (v) => ({ shape: 'cylinder', labels: { r: v.r, h: v.h } }),
        gen(r) {
          const x = r.int(2, 8);
          const h = r.int(3, 12);
          const ends = 2 * x * x;
          const side = 2 * x * h;
          return { vars: { r: x, h, ends, side, k: ends + side }, answer: R(ends + side) };
        },
        prompt: {
          en: 'A closed cylinder has a radius of {r} cm and a height of {h} cm. Its surface area is 2πr² + 2πrh. Leave π in the answer and find k:\nSA = kπ',
          es: 'Un cilindro cerrado tiene un radio de {r} cm y una altura de {h} cm. El área de su superficie es 2πr² + 2πrh. Deja π en la respuesta y halla k:\nSA = kπ',
          ta: 'மூடிய ஒரு உருளையின் ஆரம் {r} செ.மீ., உயரம் {h} செ.மீ. அதன் புறப்பரப்பு 2πr² + 2πrh. π-ஐ அப்படியே விட்டு, k-ஐக் கண்டுபிடியுங்கள்:\nSA = kπ',
        },
        hint: {
          en: 'The 2 circles: 2 × {r} × {r}. The curved side: 2 × {r} × {h}. Add them.',
          es: 'Los 2 círculos: 2 × {r} × {r}. El lado curvo: 2 × {r} × {h}. Súmalos.',
          ta: '2 வட்டங்கள்: 2 × {r} × {r}. வளைந்த பக்கம்: 2 × {r} × {h}. இரண்டையும் கூட்டுங்கள்.',
        },
        solution: { en: '2πr² = 2 × {r}² × π = {ends}π\n2πrh = 2 × {r} × {h} × π = {side}π\nSA = {ends}π + {side}π\nSA = {k}π' },
        mistakes: (v) => wrong(n(v, 'side'), n(v, 'side') + n(v, 'ends') / 2, n(v, 'r') ** 2 * n(v, 'h'), n(v, 'k') / 2),
      },
      {
        id: 'cylinder-drum',
        fields: ['V'],
        figure: (v) => ({ shape: 'cylinder', labels: { r: v.r, h: v.h } }),
        gen(r) {
          const x = r.pick([7, 14, 21]);
          const h = r.pick([5, 10, 15, 20, 30]);
          const area = (22 * x * x) / 7;
          return { vars: { r: x, h, sq: x * x, area, V: area * h }, answer: R(area * h) };
        },
        prompt: {
          en: 'A round water pot is shaped like a cylinder. Its radius is {r} cm and its height is {h} cm. How many cm³ of water does it hold? Use π = 22/7.',
          es: 'Una olla de agua tiene forma de cilindro. Su radio es {r} cm y su altura es {h} cm. ¿Cuántos cm³ de agua le caben? Usa π = 22/7.',
          ta: 'ஒரு தண்ணீர்ப் பாத்திரம் உருளை வடிவில் இருக்கிறது. அதன் ஆரம் {r} செ.மீ., உயரம் {h} செ.மீ. அதில் எத்தனை செ.மீ.³ தண்ணீர் பிடிக்கும்? π = 22/7 என்று எடுத்துக்கொள்ளுங்கள்.',
        },
        hint: {
          en: 'First the area of the circle: 22/7 × {r} × {r}. Then multiply by the height, {h}.',
          es: 'Primero el área del círculo: 22/7 × {r} × {r}. Luego multiplica por la altura, {h}.',
          ta: 'முதலில் வட்டத்தின் பரப்பு: 22/7 × {r} × {r}. பிறகு உயரம் {h}-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'V = 22/7 × {r}² × {h}\n22/7 × {sq} = {area}\nV = {area} × {h}\nV = {V}' },
        mistakes: (v) => wrong(n(v, 'sq') * n(v, 'h'), (22 * n(v, 'r') * n(v, 'h')) / 7, 2 * n(v, 'V')),
      },
      {
        id: 'cylinder-height',
        fields: ['h'],
        figure: (v) => ({ shape: 'cylinder', labels: { r: v.r, h: '?' } }),
        gen(r) {
          const x = r.int(2, 9);
          const h = r.int(3, 12);
          return { vars: { r: x, h, sq: x * x, k: x * x * h }, answer: R(h) };
        },
        prompt: {
          en: 'A cylinder has a volume of {k}π cm³ and a radius of {r} cm. What is its height, in cm?',
          es: 'Un cilindro tiene un volumen de {k}π cm³ y un radio de {r} cm. ¿Cuál es su altura, en cm?',
          ta: 'ஒரு உருளையின் கன அளவு {k}π செ.மீ.³, ஆரம் {r} செ.மீ. அதன் உயரம் எத்தனை செ.மீ.?',
        },
        hint: {
          en: 'π × {r}² × h = {k}π. Both sides have π, so {sq} × h = {k}.',
          es: 'π × {r}² × h = {k}π. Los dos lados tienen π, así que {sq} × h = {k}.',
          ta: 'π × {r}² × h = {k}π. இரண்டு பக்கமும் π இருப்பதால் {sq} × h = {k}.',
        },
        solution: { en: '{r}² × h = {k}\n{sq} × h = {k}\nh = {k} ÷ {sq}\nh = {h}' },
        mistakes: (v) => wrong(n(v, 'k') / n(v, 'r'), n(v, 'k') / (2 * n(v, 'r')), n(v, 'h') + 1, n(v, 'h') + 2),
      },
    ],
  },
  {
    id: 'solid-prism',
    unit: UNIT,
    title: { en: 'Triangular prism', es: 'Prisma triangular', ta: 'முக்கோணப் பட்டகம்' },
    summary: {
      en: 'Volume = base area × height.',
      es: 'Volumen = área de la base × altura.',
      ta: 'கன அளவு = அடிப்பரப்பு × உயரம்.',
    },
    prereqs: ['solid-box'],
    lesson: {
      figure: { shape: 'prism', labels: { b: 'b', t: 't', h: 'h' } },
      body: {
        en: 'A triangular prism is a tent shape: two matching triangles joined by 3 rectangles. The triangle is called the base, even when the prism lies on its side. The height h of the prism is how far apart the two triangles are. For any prism:\nV = B × h\nB is the base area. Here it is the area of the triangle: half of its bottom side b times its own height t.\nB = 1/2 × b × t\nFor the surface area, add the 2 triangles and the 3 rectangles.',
        es: 'Un prisma triangular tiene forma de tienda de campaña: dos triángulos iguales unidos por 3 rectángulos. El triángulo se llama base, aunque el prisma esté acostado. La altura h del prisma es la distancia entre los dos triángulos. Para cualquier prisma:\nV = B × h\nB es el área de la base. Aquí es el área del triángulo: la mitad de su lado de abajo b por su propia altura t.\nB = 1/2 × b × t\nPara el área de la superficie, suma los 2 triángulos y los 3 rectángulos.',
        ta: 'முக்கோணப் பட்டகம் கூடார வடிவம்: ஒரே மாதிரி இரண்டு முக்கோணங்களை 3 செவ்வகங்கள் இணைக்கும். பட்டகம் படுத்திருந்தாலும் முக்கோணத்தைத்தான் அடிப்பக்கம் என்கிறோம். இரண்டு முக்கோணங்களுக்கும் இடையே உள்ள தூரம்தான் பட்டகத்தின் உயரம் h. எந்தப் பட்டகத்துக்கும்:\nV = B × h\nB என்பது அடிப்பரப்பு. இங்கே அது முக்கோணத்தின் பரப்பு: அதன் கீழ்ப்பக்கம் b, அதன் சொந்த உயரம் t, இரண்டையும் பெருக்கி அதில் பாதி.\nB = 1/2 × b × t\nபுறப்பரப்புக்கு, 2 முக்கோணங்களையும் 3 செவ்வகங்களையும் கூட்டுங்கள்.',
      },
      example: {
        en: 'The triangle has a base of 6 cm and a height of 4 cm. The prism has a height of 10 cm.\nB = 1/2 × 6 × 4 = 12\nV = 12 × 10 = 120\nThe volume is 120 cm³.\nAnother prism: its triangle has sides 3, 4 and 5 cm with a right angle between 3 and 4. The prism has a height of 10 cm.\n2 triangles: 2 × 1/2 × 3 × 4 = 12\n3 rectangles: (3 + 4 + 5) × 10 = 120\nSA = 12 + 120 = 132\nThe surface area is 132 cm².',
        es: 'El triángulo tiene una base de 6 cm y una altura de 4 cm. El prisma tiene una altura de 10 cm.\nB = 1/2 × 6 × 4 = 12\nV = 12 × 10 = 120\nEl volumen es 120 cm³.\nOtro prisma: su triángulo tiene lados de 3, 4 y 5 cm, con un ángulo recto entre 3 y 4. El prisma tiene una altura de 10 cm.\n2 triángulos: 2 × 1/2 × 3 × 4 = 12\n3 rectángulos: (3 + 4 + 5) × 10 = 120\nSA = 12 + 120 = 132\nEl área de la superficie es 132 cm².',
        ta: 'முக்கோணத்தின் அடிப்பக்கம் 6 செ.மீ., உயரம் 4 செ.மீ. பட்டகத்தின் உயரம் 10 செ.மீ.\nB = 1/2 × 6 × 4 = 12\nV = 12 × 10 = 120\nகன அளவு 120 செ.மீ.³.\nஇன்னொரு பட்டகம்: அதன் முக்கோணத்தின் பக்கங்கள் 3, 4, 5 செ.மீ. 3-க்கும் 4-க்கும் இடையே செங்கோணம். பட்டகத்தின் உயரம் 10 செ.மீ.\n2 முக்கோணங்கள்: 2 × 1/2 × 3 × 4 = 12\n3 செவ்வகங்கள்: (3 + 4 + 5) × 10 = 120\nSA = 12 + 120 = 132\nபுறப்பரப்பு 132 செ.மீ.².',
      },
    },
    teacherNotes: [
      'There are two different heights: the height of the triangle (t) and the height of the prism (h). Point at each one on the picture.',
      'Common mistake: forgetting the 1/2 in the triangle area, which doubles the volume.',
      'The first question gives the base area, so it is only base area × height.',
      'Boxes and cylinders follow the same rule: base area × height.',
    ],
    templates: [
      {
        id: 'prism-basic',
        fields: ['V'],
        figure: (v) => ({ shape: 'prism', labels: { B: v.B, h: v.h } }),
        gen(r) {
          const B = r.int(6, 30);
          const h = r.int(3, 12);
          return { vars: { B, h, V: B * h }, answer: R(B * h) };
        },
        prompt: {
          en: 'A triangular prism has a base area of {B} cm² and a height of {h} cm. Find its volume in cm³:\nV = B × h',
          es: 'Un prisma triangular tiene un área de la base de {B} cm² y una altura de {h} cm. Halla su volumen en cm³:\nV = B × h',
          ta: 'ஒரு முக்கோணப் பட்டகத்தின் அடிப்பரப்பு {B} செ.மீ.², உயரம் {h} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = B × h',
        },
        hint: {
          en: 'The area of the triangle is already done for you: it is {B}. Multiply it by the height, {h}.',
          es: 'El área del triángulo ya está calculada: es {B}. Multiplícala por la altura, {h}.',
          ta: 'முக்கோணத்தின் பரப்பு ஏற்கனவே தெரியும்: {B}. அதை உயரம் {h}-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'V = {B} × {h}\nV = {V}' },
        mistakes: (v) => wrong(n(v, 'V') / 2, n(v, 'B') + n(v, 'h'), n(v, 'V') / 3, 2 * n(v, 'V'), n(v, 'V') + n(v, 'B')),
      },
      {
        id: 'prism-volume',
        fields: ['V'],
        figure: (v) => ({ shape: 'prism', labels: { b: v.b, t: v.t, h: v.h } }),
        gen(r) {
          const b = 2 * r.int(2, 6);
          const t = r.int(3, 9);
          const h = r.int(5, 15);
          return { vars: { b, t, h, B: (b * t) / 2, V: (b * t * h) / 2 }, answer: R((b * t * h) / 2) };
        },
        prompt: {
          en: 'The base of a prism is a triangle with a bottom side of {b} cm and a height of {t} cm. The two triangles are {h} cm apart. Find the volume in cm³:\nV = B × h',
          es: 'La base de un prisma es un triángulo con un lado de abajo de {b} cm y una altura de {t} cm. Los dos triángulos están a {h} cm uno del otro. Halla el volumen en cm³:\nV = B × h',
          ta: 'ஒரு பட்டகத்தின் முக்கோணத்துக்குக் கீழ்ப்பக்கம் {b} செ.மீ., உயரம் {t} செ.மீ. இரண்டு முக்கோணங்களுக்கும் இடையே {h} செ.மீ. தூரம். கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = B × h',
        },
        hint: {
          en: 'First the area of the triangle: B = 1/2 × {b} × {t}. Then multiply by {h}.',
          es: 'Primero el área del triángulo: B = 1/2 × {b} × {t}. Luego multiplica por {h}.',
          ta: 'முதலில் முக்கோணத்தின் பரப்பு: B = 1/2 × {b} × {t}. பிறகு {h}-ஆல் பெருக்குங்கள்.',
        },
        solution: { en: 'B = 1/2 × {b} × {t} = {B}\nV = {B} × {h}\nV = {V}' },
        mistakes: (v) => wrong(2 * n(v, 'V'), n(v, 'B'), n(v, 'b') + n(v, 't') + n(v, 'h'), n(v, 'V') / 2),
      },
      {
        id: 'prism-tent',
        fields: ['V'],
        figure: (v) => ({ shape: 'prism', labels: { b: v.b, t: v.t, h: v.h } }),
        gen(r) {
          const b = r.pick([2, 4, 6]);
          const t = r.int(2, 4);
          const h = r.int(3, 9);
          return { vars: { b, t, h, B: (b * t) / 2, V: (b * t * h) / 2 }, answer: R((b * t * h) / 2) };
        },
        prompt: {
          en: 'A tent is a triangular prism. The front is a triangle {b} m wide and {t} m high. The tent is {h} m long. How many m³ of space are inside?',
          es: 'Una tienda de campaña es un prisma triangular. El frente es un triángulo de {b} m de ancho y {t} m de alto. La tienda mide {h} m de largo. ¿Cuántos m³ de espacio hay dentro?',
          ta: 'ஒரு கூடாரம் முக்கோணப் பட்டக வடிவில் இருக்கிறது. அதன் முன்பக்கம் {b} மீ. அகலமும் {t} மீ. உயரமும் உள்ள முக்கோணம். கூடாரத்தின் நீளம் {h} மீ. உள்ளே எத்தனை மீ.³ இடம் இருக்கிறது?',
        },
        hint: {
          en: 'The front triangle is the base. Its area is 1/2 × {b} × {t}. Multiply by how long the tent is.',
          es: 'El triángulo del frente es la base. Su área es 1/2 × {b} × {t}. Multiplica por el largo de la tienda.',
          ta: 'முன்பக்க முக்கோணத்தின் பரப்பு 1/2 × {b} × {t}. அதைக் கூடாரத்தின் நீளத்தால் பெருக்குங்கள்.',
        },
        solution: { en: 'B = 1/2 × {b} × {t} = {B}\nV = {B} × {h}\nV = {V}' },
        mistakes: (v) => wrong(2 * n(v, 'V'), n(v, 'B'), n(v, 'b') + n(v, 't') + n(v, 'h'), n(v, 'V') + n(v, 'B')),
      },
      {
        id: 'prism-height',
        fields: ['h'],
        figure: (v) => ({ shape: 'prism', labels: { B: v.B, h: '?' } }),
        gen(r) {
          const B = r.int(6, 25);
          const h = r.int(3, 12);
          return { vars: { B, h, V: B * h }, answer: R(h) };
        },
        prompt: {
          en: 'A triangular prism has a volume of {V} cm³ and a base area of {B} cm². What is its height, in cm?',
          es: 'Un prisma triangular tiene un volumen de {V} cm³ y un área de la base de {B} cm². ¿Cuál es su altura, en cm?',
          ta: 'ஒரு முக்கோணப் பட்டகத்தின் கன அளவு {V} செ.மீ.³, அடிப்பரப்பு {B} செ.மீ.². அதன் உயரம் எத்தனை செ.மீ.?',
        },
        hint: {
          en: '{B} × h = {V}. Divide {V} by {B}.',
          es: '{B} × h = {V}. Divide {V} entre {B}.',
          ta: '{B} × h = {V}. {V}-ஐ {B}-ஆல் வகுங்கள்.',
        },
        solution: { en: '{B} × h = {V}\nh = {V} ÷ {B}\nh = {h}' },
        mistakes: (v) => wrong(2 * n(v, 'h'), 3 * n(v, 'h'), n(v, 'V') - n(v, 'B'), n(v, 'h') + 1),
      },
      {
        id: 'prism-surface',
        fields: ['SA'],
        figure: (v) => ({ shape: 'wedge', labels: { a: v.a, b: v.b, c: v.c, h: v.h } }),
        gen(r) {
          const [a, b, c] = r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [5, 12, 13],
            [9, 12, 15],
          ]);
          const h = r.int(4, 12);
          const around = a + b + c;
          return { vars: { a, b, c, h, ends: a * b, around, sides: around * h, S: a * b + around * h }, answer: R(a * b + around * h) };
        },
        prompt: {
          en: 'The base of a prism is a right triangle with sides {a}, {b} and {c} cm. The right angle is between {a} and {b}. The prism has a height of {h} cm. Find its surface area in cm².',
          es: 'La base de un prisma es un triángulo rectángulo con lados de {a}, {b} y {c} cm. El ángulo recto está entre {a} y {b}. El prisma tiene una altura de {h} cm. Halla el área de su superficie en cm².',
          ta: 'ஒரு பட்டகத்தின் அடிப்பக்கம் ஒரு செங்கோண முக்கோணம். அதன் பக்கங்கள் {a}, {b}, {c} செ.மீ. {a}-க்கும் {b}-க்கும் இடையே செங்கோணம். பட்டகத்தின் உயரம் {h} செ.மீ. அதன் புறப்பரப்பை செ.மீ.²-இல் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'Each triangle is 1/2 × {a} × {b}, and there are 2 of them. The 3 rectangles are {a} × {h}, {b} × {h} and {c} × {h}. Add everything.',
          es: 'Cada triángulo es 1/2 × {a} × {b}, y hay 2. Los 3 rectángulos son {a} × {h}, {b} × {h} y {c} × {h}. Suma todo.',
          ta: 'ஒவ்வொரு முக்கோணமும் 1/2 × {a} × {b}, அப்படி 2 உண்டு. 3 செவ்வகங்கள்: {a} × {h}, {b} × {h}, {c} × {h}. எல்லாவற்றையும் கூட்டுங்கள்.',
        },
        solution: { en: '2 × 1/2 × {a} × {b} = {ends}\n({a} + {b} + {c}) × {h} = {around} × {h} = {sides}\nSA = {ends} + {sides}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 'sides'), n(v, 'sides') + n(v, 'ends') / 2, n(v, 'sides') + 2 * n(v, 'ends'), (n(v, 'ends') * n(v, 'h')) / 2),
      },
    ],
  },
  {
    id: 'solid-pyramid',
    unit: UNIT,
    title: { en: 'Triangular pyramid', es: 'Pirámide triangular', ta: 'முக்கோணப் பிரமிடு' },
    summary: {
      en: 'One third of base area × height.',
      es: 'Un tercio del área de la base × altura.',
      ta: 'அடிப்பரப்பு × உயரம், அதில் மூன்றில் ஒரு பங்கு.',
    },
    prereqs: ['solid-prism'],
    lesson: {
      figure: { shape: 'pyramid', labels: { h: 'h', B: 'B' } },
      body: {
        en: 'A triangular pyramid has a triangle at the bottom (the base) and 3 more triangles that meet at a point on top. The height h goes straight down from the top point to the base. Take a prism with the same base and the same height. Exactly 3 pyramids fill that prism. So the pyramid is one third of it:\nV = 1/3 × B × h\nB is the base area, the area of the bottom triangle:\nB = 1/2 × b × t\nFor the surface area, add the areas of all 4 triangles.',
        es: 'Una pirámide triangular tiene un triángulo abajo (la base) y otros 3 triángulos que se juntan en una punta arriba. La altura h baja recta desde la punta hasta la base. Toma un prisma con la misma base y la misma altura. Exactamente 3 pirámides llenan ese prisma. Así que la pirámide es un tercio:\nV = 1/3 × B × h\nB es el área de la base, el área del triángulo de abajo:\nB = 1/2 × b × t\nPara el área de la superficie, suma las áreas de los 4 triángulos.',
        ta: 'முக்கோணப் பிரமிடுக்கு கீழே ஒரு முக்கோணம் (அடிப்பக்கம்), மேலே ஒரு முனையில் சேரும் இன்னும் 3 முக்கோணங்கள் உண்டு. உயரம் h என்பது மேல் முனையிலிருந்து அடிப்பக்கத்துக்கு நேராகக் கீழே உள்ள தூரம். அதே அடிப்பரப்பும் அதே உயரமும் உள்ள ஒரு பட்டகத்தை எடுத்துக்கொள்ளுங்கள். சரியாக 3 பிரமிடுகள் அந்தப் பட்டகத்தை நிரப்பும். அதனால் பிரமிடு அதில் மூன்றில் ஒரு பங்கு:\nV = 1/3 × B × h\nB என்பது அடிப்பரப்பு, அதாவது கீழே உள்ள முக்கோணத்தின் பரப்பு:\nB = 1/2 × b × t\nபுறப்பரப்புக்கு, 4 முக்கோணங்களின் பரப்பையும் கூட்டுங்கள்.',
      },
      example: {
        en: 'The bottom triangle has a base of 6 cm and a height of 5 cm. The pyramid has a height of 8 cm.\nB = 1/2 × 6 × 5 = 15\nV = 1/3 × 15 × 8\nV = 1/3 × 120 = 40\nThe volume is 40 cm³.\nAnother pyramid: the base has an area of 16 cm², and each of the 3 side faces has an area of 21 cm².\nSA = 16 + 3 × 21 = 79\nThe surface area is 79 cm².',
        es: 'El triángulo de abajo tiene una base de 6 cm y una altura de 5 cm. La pirámide tiene una altura de 8 cm.\nB = 1/2 × 6 × 5 = 15\nV = 1/3 × 15 × 8\nV = 1/3 × 120 = 40\nEl volumen es 40 cm³.\nOtra pirámide: la base tiene un área de 16 cm², y cada una de las 3 caras laterales tiene un área de 21 cm².\nSA = 16 + 3 × 21 = 79\nEl área de la superficie es 79 cm².',
        ta: 'கீழ் முக்கோணத்தின் அடிப்பக்கம் 6 செ.மீ., உயரம் 5 செ.மீ. பிரமிடின் உயரம் 8 செ.மீ.\nB = 1/2 × 6 × 5 = 15\nV = 1/3 × 15 × 8\nV = 1/3 × 120 = 40\nகன அளவு 40 செ.மீ.³.\nஇன்னொரு பிரமிடு: அடிப்பரப்பு 16 செ.மீ.², மூன்று பக்க முகங்களும் ஒவ்வொன்றும் 21 செ.மீ.².\nSA = 16 + 3 × 21 = 79\nபுறப்பரப்பு 79 செ.மீ.².',
      },
    },
    teacherNotes: [
      'Show it with rice or sand: 3 full pyramids fill a prism with the same base and height.',
      'Common mistake: forgetting the 1/3, or using 1/2 instead.',
      'When the base area is not given there are two fractions: 1/2 for the triangle and 1/3 for the pyramid.',
      'In the surface area question the base area is rounded to a whole number.',
    ],
    templates: [
      {
        id: 'pyramid-basic',
        fields: ['V'],
        figure: (v) => ({ shape: 'pyramid', labels: { B: v.B, h: v.h } }),
        gen(r) {
          const three = r.int(2, 10);
          const other = r.int(4, 12);
          const [B, h] = r.pick([true, false]) ? [3 * three, other] : [other, 3 * r.int(1, 4)];
          return { vars: { B, h, Bh: B * h, V: (B * h) / 3 }, answer: R((B * h) / 3) };
        },
        prompt: {
          en: 'A triangular pyramid has a base area of {B} cm² and a height of {h} cm. Find its volume in cm³:\nV = 1/3 × B × h',
          es: 'Una pirámide triangular tiene un área de la base de {B} cm² y una altura de {h} cm. Halla su volumen en cm³:\nV = 1/3 × B × h',
          ta: 'ஒரு முக்கோணப் பிரமிடின் அடிப்பரப்பு {B} செ.மீ.², உயரம் {h} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = 1/3 × B × h',
        },
        hint: {
          en: 'Multiply {B} × {h}, then divide by 3.',
          es: 'Multiplica {B} × {h} y divide entre 3.',
          ta: '{B} × {h} பெருக்கி, 3-ஆல் வகுங்கள்.',
        },
        solution: { en: 'V = 1/3 × {B} × {h}\nV = {Bh} ÷ 3\nV = {V}' },
        mistakes: (v) => wrong(n(v, 'Bh'), n(v, 'Bh') / 2, 3 * n(v, 'Bh'), 2 * n(v, 'V')),
      },
      {
        id: 'pyramid-prism',
        fields: ['V'],
        figure: () => ({ shape: 'pyramid', labels: {} }),
        gen(r) {
          const V = r.int(5, 60);
          return { vars: { P: 3 * V, V }, answer: R(V) };
        },
        prompt: {
          en: 'A triangular prism holds {P} cm³ of rice. A triangular pyramid has the same base and the same height. How many cm³ of rice does the pyramid hold?',
          es: 'En un prisma triangular caben {P} cm³ de arroz. Una pirámide triangular tiene la misma base y la misma altura. ¿Cuántos cm³ de arroz caben en la pirámide?',
          ta: 'ஒரு முக்கோணப் பட்டகத்தில் {P} செ.மீ.³ அரிசி பிடிக்கும். ஒரு முக்கோணப் பிரமிடுக்கும் அதே அடிப்பரப்பு, அதே உயரம். பிரமிடில் எத்தனை செ.மீ.³ அரிசி பிடிக்கும்?',
        },
        hint: {
          en: '3 pyramids fill one prism with the same base and height.',
          es: '3 pirámides llenan un prisma con la misma base y altura.',
          ta: 'அதே அடிப்பரப்பும் உயரமும் உள்ள ஒரு பட்டகத்தை 3 பிரமிடுகள் நிரப்பும்.',
        },
        solution: { en: 'V = {P} ÷ 3\nV = {V}' },
        mistakes: (v) => wrong(3 * n(v, 'P'), n(v, 'P') / 2, n(v, 'P'), 2 * n(v, 'V')),
      },
      {
        id: 'pyramid-volume',
        fields: ['V'],
        figure: (v) => ({ shape: 'pyramid', labels: { b: v.b, t: v.t, h: v.h } }),
        gen(r) {
          const b = 2 * r.int(2, 6);
          const t = r.int(3, 9);
          const B = (b * t) / 2;
          const h = B % 3 === 0 ? r.int(4, 12) : 3 * r.int(2, 4);
          return { vars: { b, t, h, B, Bh: B * h, V: (B * h) / 3 }, answer: R((B * h) / 3) };
        },
        prompt: {
          en: 'The bottom triangle of a pyramid has a base of {b} cm and a height of {t} cm. The pyramid itself is {h} cm high. Find its volume in cm³:\nV = 1/3 × B × h',
          es: 'El triángulo de abajo de una pirámide tiene una base de {b} cm y una altura de {t} cm. La pirámide mide {h} cm de alto. Halla su volumen en cm³:\nV = 1/3 × B × h',
          ta: 'ஒரு பிரமிடின் கீழ் முக்கோணத்துக்கு அடிப்பக்கம் {b} செ.மீ., உயரம் {t} செ.மீ. பிரமிடின் உயரம் {h} செ.மீ. அதன் கன அளவை செ.மீ.³-இல் கண்டுபிடியுங்கள்:\nV = 1/3 × B × h',
        },
        hint: {
          en: 'First the bottom triangle: B = 1/2 × {b} × {t}. Then multiply by {h} and divide by 3.',
          es: 'Primero el triángulo de abajo: B = 1/2 × {b} × {t}. Luego multiplica por {h} y divide entre 3.',
          ta: 'முதலில் கீழ் முக்கோணம்: B = 1/2 × {b} × {t}. பிறகு {h}-ஆல் பெருக்கி, 3-ஆல் வகுங்கள்.',
        },
        solution: { en: 'B = 1/2 × {b} × {t} = {B}\nV = 1/3 × {B} × {h}\nV = {Bh} ÷ 3\nV = {V}' },
        mistakes: (v) => wrong(2 * n(v, 'V'), n(v, 'Bh'), 6 * n(v, 'V'), n(v, 'B')),
      },
      {
        id: 'pyramid-height',
        fields: ['h'],
        figure: (v) => ({ shape: 'pyramid', labels: { B: v.B, h: '?' } }),
        gen(r) {
          const B = 3 * r.int(2, 10);
          const h = r.int(3, 12);
          return { vars: { B, h, V: (B * h) / 3, Bh: B * h }, answer: R(h) };
        },
        prompt: {
          en: 'A triangular pyramid has a volume of {V} cm³ and a base area of {B} cm². What is its height, in cm?',
          es: 'Una pirámide triangular tiene un volumen de {V} cm³ y un área de la base de {B} cm². ¿Cuál es su altura, en cm?',
          ta: 'ஒரு முக்கோணப் பிரமிடின் கன அளவு {V} செ.மீ.³, அடிப்பரப்பு {B} செ.மீ.². அதன் உயரம் எத்தனை செ.மீ.?',
        },
        hint: {
          en: '1/3 × {B} × h = {V}. Multiply {V} by 3 first, then divide by {B}.',
          es: '1/3 × {B} × h = {V}. Primero multiplica {V} por 3 y luego divide entre {B}.',
          ta: '1/3 × {B} × h = {V}. முதலில் {V}-ஐ 3-ஆல் பெருக்கி, பிறகு {B}-ஆல் வகுங்கள்.',
        },
        solution: { en: '1/3 × {B} × h = {V}\n{B} × h = {V} × 3 = {Bh}\nh = {Bh} ÷ {B}\nh = {h}' },
        mistakes: (v) => wrong(n(v, 'h') / 3, 3 * n(v, 'h'), n(v, 'h') + 1, 2 * n(v, 'h')),
      },
      {
        id: 'pyramid-surface',
        fields: ['SA'],
        figure: (v) => ({ shape: 'pyramid', labels: { b: v.b, s: v.s, B: v.B } }),
        gen(r) {
          // The base is an equilateral triangle with side b, so its area is rounded to a whole number.
          const [b, B] = r.pick([
            [4, 7],
            [6, 16],
            [8, 28],
            [10, 43],
            [12, 62],
          ]);
          const s = r.int(b, b + 6);
          const face = (b * s) / 2;
          return { vars: { b, B, s, face, three: 3 * face, S: B + 3 * face }, answer: R(B + 3 * face) };
        },
        prompt: {
          en: 'A triangular pyramid has a base area of about {B} cm². Each of its 3 side faces is a triangle with a base of {b} cm and a height of {s} cm. Find the surface area in cm².',
          es: 'Una pirámide triangular tiene un área de la base de unos {B} cm². Cada una de sus 3 caras laterales es un triángulo con una base de {b} cm y una altura de {s} cm. Halla el área de la superficie en cm².',
          ta: 'ஒரு முக்கோணப் பிரமிடின் அடிப்பரப்பு சுமார் {B} செ.மீ.². அதன் 3 பக்க முகங்களும் முக்கோணங்கள். ஒவ்வொன்றுக்கும் அடிப்பக்கம் {b} செ.மீ., உயரம் {s} செ.மீ. புறப்பரப்பை செ.மீ.²-இல் கண்டுபிடியுங்கள்.',
        },
        hint: {
          en: 'One side face is 1/2 × {b} × {s}. Take 3 of them, then add the base, {B}.',
          es: 'Una cara lateral es 1/2 × {b} × {s}. Toma 3 y suma la base, {B}.',
          ta: 'ஒரு பக்க முகம் 1/2 × {b} × {s}. அப்படி 3 எடுத்து, அடிப்பரப்பு {B}-ஐக் கூட்டுங்கள்.',
        },
        solution: { en: '1/2 × {b} × {s} = {face}\n3 × {face} = {three}\nSA = {B} + {three}\nSA = {S}' },
        mistakes: (v) => wrong(n(v, 'three'), n(v, 'B') + n(v, 'face'), n(v, 'B') + 2 * n(v, 'three'), n(v, 'B') + 4 * n(v, 'face')),
      },
    ],
  },
];
