// All projects live in this file, in the order they appear on the site.
// To add one: import its images, then copy a block below and change it.
//
// The numbers (x, y, width...) are measured in Figma, on a page 1440px wide.
// They only count on big screens. Phones stack everything in one column.

import type01Backdrop from '../assets/backdrops/type01.svg';
import type01StripBackdrop from '../assets/backdrops/type01-strip.svg';
import type01Art from '../assets/art/type01.svg';
import type01Home from '../assets/screens/type01-home.webp';
import type01Program from '../assets/screens/type01-program.webp';
import type01Speakers from '../assets/screens/type01-speakers.webp';
import type01Tickets from '../assets/screens/type01-tickets.webp';
import type01MobileHome from '../assets/screens/type01-mobile-home.webp';
import type01MobileSpeakers from '../assets/screens/type01-mobile-speakers.webp';
import type01MobileTickets from '../assets/screens/type01-mobile-tickets.webp';

import oddBackdrop from '../assets/backdrops/odd-one-in.svg';
import oddStripBackdrop from '../assets/backdrops/odd-one-in-strip.svg';
import oddArt from '../assets/art/odd-one-in.webp';
import oddQuiz from '../assets/screens/odd-quiz.webp';
import oddClubs from '../assets/screens/odd-clubs.webp';
import oddShop from '../assets/screens/odd-shop.webp';
import oddMatch from '../assets/screens/odd-match.webp';

import pastaBackdrop from '../assets/backdrops/pasta-peloton.svg';
import pastaArt from '../assets/art/pasta-peloton.webp';
import pastaSpaghetti from '../assets/screens/pasta-spaghetti.webp';
import pastaKitchen from '../assets/screens/pasta-kitchen.webp';
import pastaForm from '../assets/screens/pasta-form.webp';

import snackBackdrop from '../assets/backdrops/snack-safari.webp';
import snackArt from '../assets/art/snack-safari.webp';
import ant1 from '../assets/art/ant-1.svg';
import ant2 from '../assets/art/ant-2.svg';
import snackChef from '../assets/screens/snack-chef.webp';
import snackBasecamp from '../assets/screens/snack-basecamp.webp';
import snackFooter from '../assets/screens/snack-footer.webp';

import energyBackdrop from '../assets/backdrops/energy-well-spent.svg';
import energyArt from '../assets/art/energy-well-spent.svg';
import boltTop from '../assets/art/bolt-top.svg';
import boltBottom from '../assets/art/bolt-bottom.svg';
import telescope from '../assets/art/telescope.svg';
import magnifier from '../assets/art/magnifier.svg';
import energyLevel from '../assets/screens/energy-level.webp';
import energyDate from '../assets/screens/energy-date.webp';
import energySummary from '../assets/screens/energy-summary.webp';

import wallSky from '../assets/backdrops/great-wall-sky.svg';
import wallArt from '../assets/art/great-wall.webp';
import mars from '../assets/art/mars.svg';
import moonChairs from '../assets/art/moon-chairs.webp';
import moonScene from '../assets/art/moon-scene.webp';
import book from '../assets/art/book.webp';
import wallStukeley from '../assets/screens/myth-stukeley.webp';
import wallQuote from '../assets/screens/myth-wall.webp';

export const projects = [
	{
		slug: 'type01', // the address: /my-work/type01/
		name: 'TYPE01',
		title: ['TYPE', '01'], // light italic line, bold line
		kind: 'Conference website',
		summary: 'A typography conference in London that shouts its own name.',
		art: type01Art,
		backdrop: type01Backdrop,

		// The strip on the homepage and on My work
		strip: {
			backdrop: type01StripBackdrop,
			height: 940,
			overlap: 150, // how far the next strip slides over this one
			text: { x: 70, y: 220 },
			art: { x: 719, y: 30, width: 661 },
			titleOffset: 0.7,
		},

		// The project page
		page: {
			// \u00a0 is a space that never breaks, it keeps the last words together
			subtitle: 'A typography conference in London that shouts its\u00a0own\u00a0name.',
			subtitleColor: '#ff4fa3',
			text: [
				'I really wanted to work with gradients, and I haven’t stopped using them since.',
				'I usually use lots of illustrations, but here the typography does all the work.',
				'It was a different approach for me, and I’m really happy with how it turned out.',
			],
			what: 'Conference website, desktop and mobile',
			role: 'Visual design',
			madeWith: 'Illustrator and Figma',
			when: 'Visual Design 3 - Sept→Nov 2026',
			art: { x: 0, y: 0, width: 661 },
			backdropTop: 240,
			spaceBottom: 457,
			spaceAroundCards: [28, 65],
			// Every [ ] is one row of pictures
			pictures: [
				[{ src: type01Home, width: 1300, height: 1235, alt: 'Homepage of TYPE01 with the big slanted logo and the dates 14 and 15 March' }],
				[
					{ src: type01Program, width: 374, height: 505, alt: 'Program page' },
					{ src: type01Speakers, width: 439, height: 505, alt: 'Speakers page with portraits' },
					{ src: type01Tickets, width: 439, height: 505, alt: 'Tickets page with prices' },
				],
				[
					{ src: type01MobileHome, width: 417, height: 876, alt: 'Homepage on a phone' },
					{ src: type01MobileSpeakers, width: 417, height: 876, alt: 'Speakers page on a phone' },
					{ src: type01MobileTickets, width: 417, height: 876, alt: 'Tickets page on a phone' },
				],
			],
		},
	},
	{
		slug: 'odd-one-in',
		name: 'Odd One In',
		title: ['Odd', 'One In'],
		kind: 'Campaign website',
		summary: 'A Happy Socks campaign for everyone who has something extra.',
		art: oddArt,
		backdrop: oddBackdrop,
		strip: {
			backdrop: oddStripBackdrop,
			height: 900,
			overlap: 60,
			text: { x: 800, y: 220 },
			art: { x: 80, y: 180, width: 671 },
			titleOffset: 0.47,
		},
		page: {
			subtitle: 'A Happy Socks campaign for World Down Syndrome Day, for everyone who has something extra.',
			subtitleColor: '#e48bec',
			text: [
				'You find out which odd sock you are, get matched with a club, and wear odd socks together on 21 March.',
				'I love the visual style of this one. There are still a few pages I want to add when I have the time.',
			],
			what: 'Campaign website for World Down Syndrome Day, with Happy Socks as the brand',
			role: 'Design and illustration',
			madeWith: 'Adobe Fresco, Illustrator and Figma',
			when: 'Visual Design 3 - Nov/Dec 2026',
			art: { x: 0, y: 0, width: 671 },
			backdropTop: 113,
			spaceBottom: 330,
			spaceAroundCards: [148, 198],
			pictures: [
				[{ src: oddQuiz, width: 1300, height: 926, alt: 'Quiz page that asks “What’s your odd sock?” with six answers' }],
				[
					{ src: oddClubs, width: 430, height: 482, alt: 'Overview of the clubs' },
					{ src: oddShop, width: 376, height: 482, alt: 'Shop with colourful socks' },
					{ src: oddMatch, width: 446, height: 482, alt: 'Match page: The Collectors' },
				],
			],
		},
	},
	{
		slug: 'pasta-peloton',
		name: 'Pasta Peloton',
		title: ['Pasta', 'Peloton'],
		kind: 'Website and illustration',
		summary: 'A network of cyclists, connected by a strand of spaghetti.',
		art: pastaArt,
		backdrop: pastaBackdrop,
		titleColor: '#ffefd2',
		textColor: 'var(--marine)', // dark text, because the background is light
		strip: {
			height: 1030,
			overlap: 190,
			text: { x: 70, y: 224 },
			art: { x: 729, y: 180, width: 644 },
			titleSize: 166,
			titleOffset: 0.36,
		},
		page: {
			titleSize: 232,
			subtitle: 'A network of cyclists, connected by a strand of spaghetti.',
			subtitleColor: 'var(--marine)',
			text: [
				'You read about the perfect booster meal, put your own bowl together and share your favourite route.',
				'This assignment was odd, and they encouraged me to make it odd. So I went with spaghetti and road cyclists.',
				'I had so much fun making the illustrations for this website!:)',
			],
			what: 'Website to bring a certain target audience together by a common habit they have: road cyclists and spaghetti with brown sugar.',
			role: 'Concept, content, design and illustration',
			madeWith: 'Adobe Fresco, Illustrator and Figma',
			when: 'Integration 2 - June 2026',
			art: { x: 10, y: 123, width: 644 },
			backdropTop: 163,
			spaceBottom: 359,
			spaceAroundCards: [200, 198],
			pictures: [
				[{ src: pastaSpaghetti, width: 1300, height: 1188, alt: 'Page about the perfect booster meal, with a big bowl of spaghetti' }],
				[
					{ src: pastaKitchen, width: 549, height: 784, alt: 'Kitchen page where you put your own bowl together' },
					{ src: pastaForm, width: 727, height: 784, alt: 'Form to share your favourite cycling route' },
				],
			],
		},
	},
	{
		slug: 'snack-safari',
		name: 'Snack Safari',
		title: ['Snack', 'Safari'],
		kind: 'Restaurant website and illustration',
		summary: 'A lunch experience for the curious.',
		art: snackArt,
		backdrop: snackBackdrop,
		strip: {
			height: 1090,
			overlap: 120,
			text: { x: 800, y: 399 },
			art: { x: -12, y: 340, width: 821 },
			titleOffset: 0.47,
		},
		page: {
			subtitle: 'A lunch experience for the curious.',
			subtitleColor: '#e3c878',
			text: [
				'An animal guide leads you through the site, from the chef to the "safari basecamp" where you book a table.',
				'This was my first visual design assignment in university. I was really proud of my geometric illustrations. It was a great start!',
			],
			what: 'A restaurant website, where people can eat bugs.',
			role: 'Content, design and illustration',
			madeWith: 'Illustrator and Figma',
			when: 'Visual Design - Sept→Dec 2025',
			art: { x: -92, y: 0, width: 821 },
			start: 430, // the mountains need more room above the text
			backdropTop: 120,
			spaceBottom: 400,
			spaceAroundCards: [85, 130],
			decorations: [
				{ src: ant1, x: 770, top: 617, width: 111 },
				{ src: ant2, x: 235, top: 716, width: 111 },
			],
			pictures: [
				[{ src: snackChef, width: 1300, height: 814, alt: 'Page about the chef, with a bug on a leaf' }],
				[
					{ src: snackBasecamp, width: 496, height: 551, alt: 'Safari basecamp page to book a table or order takeaway' },
					{ src: snackFooter, width: 780, height: 551, alt: 'Footer with opening hours and contact details' },
				],
			],
		},
	},
	{
		slug: 'energy-well-spent',
		name: 'Energy Well Spent',
		title: ['Energy', 'Well Spent'],
		kind: 'Workshop website with booking',
		summary: 'A workshop about not giving a f*ck.',
		art: energyArt,
		backdrop: energyBackdrop,
		cardTitleSize: 94,
		strip: {
			height: 900,
			overlap: 70,
			text: { x: 70, y: 282 },
			art: { x: 715, y: 180, width: 714 },
			titleSize: 122,
			titleOffset: 0.33,
		},
		page: {
			heading: 'Energy\nWell Spent',
			subtitle: 'A workshop about not giving a f*ck.',
			subtitleColor: '#ffeb3b',
			text: [
				'We got the content and wireframes, so I could put all my energy into the design. I went for neobrutalism: a crazy style for a crazy concept.',
				'I had a lot of fun with this one!',
			],
			what: 'Workshop website with booking',
			role: 'Design and illustration',
			madeWith: 'Adobe Fresco, Illustrator and Figma',
			when: 'Visual Design 2 - April-May 2026',
			art: { x: -45, y: 0, width: 714 },
			backdropTop: 163,
			spaceBottom: 468,
			spaceAroundCards: [200, 198],
			decorations: [
				{ src: boltTop, x: 928, top: 435, width: 512, phoneTop: 150 },
				{ src: telescope, x: 1030, top: 300, width: 386, phoneTop: 112 },
				{ src: boltBottom, x: 882, bottom: 168, width: 557 },
				{ src: magnifier, x: 1090, bottom: 141, width: 265 },
			],
			pictures: [
				[{ src: energyLevel, width: 1300, height: 845, alt: 'Booking step where you pick your challenge level' }],
				[
					{ src: energyDate, width: 920, height: 598, alt: 'Booking step with a calendar to pick a date' },
					{ src: energySummary, width: 356, height: 598, alt: 'Summary of the booking with the total price' },
				],
			],
		},
	},
	{
		slug: 'great-wall-myth',
		name: 'A myth that lasted centuries',
		title: ['A myth that', 'lasted\ncenturies'],
		kind: 'Illustrated story',
		summary: 'Can you really see the Great Wall of China from the moon?',
		art: wallArt,
		backdrop: wallSky,
		cardTitleSize: 62,
		strip: {
			height: 1330,
			overlap: 60,
			text: { x: 800, y: 225 },
			art: { x: 40, y: 200, width: 732 },
			titleSize: 110,
			boldSize: 128,
			titleOffset: 0.23,
			ground: moonChairs, // the moon at the bottom
		},
		page: {
			heading: 'A myth that\nlasted centuries',
			titleSize: 200,
			subtitle: 'Can you really see the Great Wall of China from the moon?',
			subtitleColor: '#ead7a8',
			text: [
				'The page follows the myth through time, from William Stukeley in 1754 to Henry Norman in 1895.',
				'This website is simply a storytelling website, about an interesting myth.',
			],
			what: 'Storytelling website about a myth',
			role: 'Concept, content, design and illustration',
			madeWith: 'Adobe Fresco, Illustrator and Figma',
			when: 'Visual Design 2 - March→May 2026',
			art: { x: -40, y: 0, width: 732 },
			backdropTop: 163,
			spaceBottom: 313,
			spaceAroundCards: [200, 198],
			decorations: [{ src: mars, x: 1180, top: 363, width: 200, phoneTop: 116 }],
			// Only this page: the sky ends on the moon, and the rest stands on the moon
			moonScene,
			pictures: [
				[
					{ src: wallStukeley, width: 771, height: 670, alt: 'Page about William Stukeley, 1754' },
					{ src: wallQuote, width: 505, height: 670, alt: 'Page about the Great Wall with a quote from 1895' },
				],
				[{ src: book, width: 1300, height: 760, plain: true, alt: 'Illustrated book, open on the page about Giovanni Schiaparelli and Mars' }],
			],
		},
	},
];
