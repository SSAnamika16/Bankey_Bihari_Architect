
import { Component } from '@angular/core';

export interface Project {
  image: string;
  alt: string;
  badge: string;
  title: string;
  shortDesc: string;
  // Extra details shown when clicked on particular project 
  location: string;
  area: string;
  year: string;
  scope: string[];
  fullDescription: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  selectedProject: Project | null = null;

  projects: Project[] = [
    {
      image: '/projects/img1.jpg',
      alt: 'Executive Director Cabin - Warm Oak',
      badge: 'Office Interior',
      title: 'Executive Director Cabin (Warm Oak)',
      shortDesc: 'Light oak wood paneling, textured stone accent wall, backlit display niches, and modern executive desk with lounge seating.',
      location: 'Kundli, Haryana',
      area: '320 sq. ft.',
      year: '2025',
      scope: ['3D Interior Design', 'Lighting Plan', 'Custom Furniture'],
      fullDescription: 'Designed to balance executive authority with warmth, this director cabin combines vertical oak fluting with a textured stone feature wall. Backlit niches showcase awards and decor, while an integrated lounge zone offers a relaxed space for client meetings.'
    },
       {
      image: '/projects/img12.jpg',
      alt: 'Open-Plan Staff Workstation',
      badge: 'Office Interior',
      title: 'Open-Plan Staff Workstation',
      shortDesc: 'Botanical accent wallpaper, fluted wood backsplash, overhead file storage, and collaborative dual-desk layout with glass partition.',
      location: 'Kundli, Haryana',
      area: '260 sq. ft.',
      year: '2025',
      scope: ['Workspace Ergonomics', '3D Interior', 'Storage Planning'],
      fullDescription: 'A bright and productive dual-desk workspace featuring botanical accent graphics, overhead closed storage, and acoustic glass partitioning to keep the team connected yet focused.'
    },
    {
      image: '/projects/img2.jpg',
      alt: 'Master Bedroom with Study & TV Wall',
      badge: '3D Interior',
      title: 'Master Bedroom & Study Suite',
      shortDesc: 'Rich walnut TV wall integrated with backlit display shelves, compact study workstation, and tufted upholstered bed.',
      location: 'Narela, Delhi',
      area: '240 sq. ft.',
      year: '2025',
      scope: ['Space Planning', '3D Visualization', 'False Ceiling'],
      fullDescription: 'A multi-functional master suite designed for modern family living. The rich walnut media wall seamlessly transitions into a compact study desk, keeping the room clutter-free while maximizing natural light and storage.'
    },
     {
      image: '/projects/img30.jpg',
      alt: 'Multi-Storey Commercial Showroom Elevation',
      badge: 'Commercial Elevation',
      title: 'Glass-Front Retail Showroom',
      shortDesc: 'Four-storey corner commercial building with floor-to-ceiling glazing, wooden signage bands, stone cladding, and warm architectural lighting.',
      location: 'Delhi NCR',
      area: '6,500 sq. ft.',
      year: '2025',
      scope: ['Commercial Architecture', '3D Elevation', 'Façade Lighting'],
      fullDescription: 'Designed for maximum street visibility, this multi-storey retail showroom wraps the corner in expansive frameless glass. Warm timber fascia bands frame brand signage across every floor, anchored by natural beige stone pillars.'
    },
 
   
    {
      image: '/projects/img4.jpg',
      alt: 'Corridor Feature Wall with Aquarium',
      badge: '3D Interior',
      title: 'Gallery Corridor & Aquarium Wall',
      shortDesc: 'Warm wood-clad hallway featuring a built-in panoramic aquarium, sculptural biophilic greenery ring, and framed art gallery.',
      location: 'Ranchi, Jharkhand',
      area: '180 sq. ft.',
      year: '2025',
      scope: ['Biophilic Design', '3D Interior', 'Custom Millwork'],
      fullDescription: 'Turning a transitional hallway into a statement zone, this corridor integrates a custom built-in aquarium with warm timber cladding, circular biophilic moss art, and curated gallery framing.'
    },
    {
      image: '/projects/img5.jpg',
      alt: 'Sagar Realtech Reception Lobby',
      badge: 'Commercial Interior',
      title: 'Sagar Realtech Reception Lobby',
      shortDesc: 'Branded corporate reception with fluted wood slats, backlit 3D signage, marble-fronted counter, and linear ceiling lighting.',
      location: 'Kundli, Haryana',
      area: '550 sq. ft.',
      year: '2025',
      scope: ['Branding Integration', 'Commercial Interior', 'Lighting Design'],
      fullDescription: 'A welcoming yet authoritative corporate front desk designed for Sagar Realtech. Fluted wood slats guide the eye toward the backlit 3D brand logo, anchored by a monolithic marble reception counter.'
    },
    {
      image: '/projects/img6.jpg',
      alt: 'Client Waiting Lounge & Courtyard View',
      badge: 'Office Interior',
      title: 'Client Lounge & Courtyard View',
      shortDesc: 'Warm tan leather seating, geometric world-map wall art, marble reception desk, and floor-to-ceiling glass opening to a green courtyard.',
      location: 'Kundli, Haryana',
      area: '480 sq. ft.',
      year: '2025',
      scope: ['Interior Design', 'Acoustic Planning', 'Furniture Layout'],
      fullDescription: 'Designed to put visiting clients at ease, this waiting lounge connects seamlessly to an outdoor green courtyard via full-height glazing, paired with plush tan leather seating and sculptural wall art.'
    },
    {
      image: '/projects/img8.jpg',
      alt: 'Master Suite Lounge & Media Wall',
      badge: '3D Interior',
      title: 'Master Suite Lounge & Media Wall',
      shortDesc: 'Plush beige L-shaped sofa against a fluted stone backdrop paired with a dark walnut TV unit and warm integrated LED shelving.',
      location: 'Daltonganj, Jharkhand',
      area: '360 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'Lighting Plan', 'Material Board'],
      fullDescription: 'An intimate private lounge inside a master suite combining soft neutral upholstery with bold dark walnut cabinetry and warm integrated shelf lighting.'
    },
    {
      image: '/projects/img13.jpg',
      alt: '76\'-6" x 37\'-6" Ground Floor Plan',
      badge: 'Floor Plan',
      title: 'North-Facing Residence Plan',
      shortDesc: '76\'-6" × 37\'-6" ground floor layout featuring dual car parking, puja room, duplex living/dining, master suite, and private lawns.',
      location: 'Narela, Delhi',
      area: '2,868 sq. ft.',
      year: '2025',
      scope: ['2D Floor Plan', 'Vastu Consultancy', 'Working Drawings'],
      fullDescription: 'A Vastu-compliant north-facing residence layout engineered for cross-ventilation and natural daylight. Includes dual car parking, a dedicated puja room, double-height living/dining area, and front/rear private lawns.'
    },
    {
      image: '/projects/img9.jpg',
      alt: 'Director Cabin Alternate Angle',
      badge: 'Office Interior',
      title: 'Executive Cabin — TV & Desk View',
      shortDesc: 'Alternate 3D perspective showcasing the glossy black stretch ceiling, marble-accented statement wall, gold trims, and media unit.',
      location: 'Kundli, Haryana',
      area: '320 sq. ft.',
      year: '2025',
      scope: ['3D Visualization', 'Ceiling Design', 'Custom Joinery'],
      fullDescription: 'This alternate angle highlights the reflective black stretch ceiling that adds visual height to the cabin, complemented by gold metallic trims and a sleek floating media console.'
    },
    {
      image: '/projects/img10.jpg',
      alt: 'Modern Living Room Interior',
      badge: '3D Interior',
      title: 'Modern Living Room & TV Lounge',
      shortDesc: 'Contemporary drawing room with curved backlit walnut TV panel, vertical fluted accents, ring chandelier, and panoramic wall art.',
      location: 'Samastipur, Bihar',
      area: '450 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'False Ceiling', 'Lighting Design'],
      fullDescription: 'A contemporary family living room anchored by a curved backlit walnut TV panel and vertical fluted detailing. A minimalist ring chandelier ties the seating and media zones together.'
    },
    {
      image: '/projects/img45.jpg',
      alt: 'Luxury Dual-Vanity Bathroom',
      badge: '3D Interior',
      title: 'Luxury Dual-Vanity Bathroom',
      shortDesc: 'Statement veined peach marble cladding, twin oval mirrors with backlit sconces, fluted floating vanity, and recessed storage niches.',
      location: 'Delhi NCR',
      area: '110 sq. ft.',
      year: '2025',
      scope: ['Wet-Area Detailing', '3D Interior', 'Lighting'],
      fullDescription: 'A spa-inspired master bath wrapped in peach-veined marble. Features twin backlit oval mirrors, a fluted floating vanity for effortless floor cleaning, and recessed shower/storage niches.'
    },
       {
      image: '/projects/img33.jpg',
      alt: 'Twin-Arch G+3 Apartment Elevation',
      badge: '3D Elevation',
      title: 'Twin-Arch G+3 Builder Floor',
      shortDesc: 'Symmetrical apartment façade combining concrete-grey arched frames, vertical fluted wood siding, glass balconies, and stilt parking.',
      location: 'Narela, Delhi',
      area: '~2,600 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Material Selection'],
      fullDescription: 'A balanced G+3 apartment elevation pairing cool grey arched plaster frames with warm fluted timber cladding on the outer wings. Wide glass balconies with warm soffit lighting sit cleanly over an open stilt parking bay.'
    },
    {
      image: '/projects/img47.jpg',
      alt: 'Dark Marble Shower & Sculptural Vanity',
      badge: '3D Interior',
      title: 'Contemporary Dark Marble Bath',
      shortDesc: 'Charcoal veined stone walls, black-framed glass rain-shower enclosure, organic backlit mirror, and sculptural wood vanity counter.',
      location: 'Delhi NCR',
      area: '95 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'Material Selection', 'Sanitary Layout'],
      fullDescription: 'Bold and moody, this bathroom pairs charcoal veined stone with matte-black framed glass partitions and an organic backlit mirror over a sculptural wooden vanity.'
    },
       {
      image: '/projects/img29.jpg',
      alt: 'Contemporary G+3 Residential Elevation',
      badge: '3D Elevation',
      title: 'Modern G+3 Residential Façade',
      shortDesc: 'Corner apartment elevation with fluted timber cladding, dark textured frames, glass balcony railings, and recessed warm lighting.',
      location: 'Delhi NCR',
      area: '3,200 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Material Palette'],
      fullDescription: 'A striking G+3 corner residential building featuring warm wooden louver panels contrasted against charcoal stone framing. Full-width glass balconies maximize natural daylight while stilt parking keeps the ground floor functional and clutter-free.'
    },
    {
      image: '/projects/img11.jpg',
      alt: 'Neo-Classical Drawing Room',
      badge: '3D Interior',
      title: 'Neo-Classical Drawing Room',
      shortDesc: 'Decorative wall mouldings paired with a dramatic black marble feature panel, beige L-shaped seating, and modern ring chandelier.',
      location: 'Chhatarpur, Jharkhand',
      area: '500 sq. ft.',
      year: '2025',
      scope: ['Neo-Classical Design', '3D Interior', 'Furniture Selection'],
      fullDescription: 'Blending timeless wall mouldings with contemporary black marble and warm brass accents, this drawing room delivers an understated neo-classical elegance.'
    },
 
    {
      image: '/projects/img17.jpg',
      alt: 'Cafe Ground Floor Plan (54 Seater)',
      badge: 'Commercial Plan',
      title: '54-Seater Café Floor Plan',
      shortDesc: 'Complete ground floor layout with family booth seating, private dining, DJ zone, 448 sq. ft. commercial kitchen, and staff dormitory.',
      location: 'Samastipur, Bihar',
      area: '2,200 sq. ft.',
      year: '2025',
      scope: ['Commercial Space Planning', 'Kitchen Workflow', 'Working Drawings'],
      fullDescription: 'Engineered for high turnover and smooth service flow, this 54-seater café layout zones family booths, private dining, a DJ corner, and a 448 sq. ft. commercial kitchen with back-of-house staff quarters.'
    },
    {
      image: '/projects/img19.jpg',
      alt: 'Modern Cafe Dining & Kitchen Counter',
      badge: 'Commercial Interior',
      title: 'Contemporary Café & Open Kitchen',
      shortDesc: 'Vibrant teal and orange upholstery, geometric monochrome flooring, fluted illuminated columns, hanging greenery, and coffee mural wall.',
      location: 'Samastipur, Bihar',
      area: '1,650 sq. ft.',
      year: '2025',
      scope: ['Theme Concept', '3D Interior', 'Lighting & Signage'],
      fullDescription: 'An energetic hospitality interior combining bold teal and burnt-orange seating with monochrome geometric flooring, hanging greenery, and an illuminated open kitchen counter.'
    },

 
    {
      image: '/projects/img31.jpg',
      alt: 'Narrow Plot G+3 Building Elevation',
      badge: '3D Elevation',
      title: 'Compact G+3 Builder Floor Façade',
      shortDesc: 'Vertical fluted wood frame with integrated LED profile strip, dark slate accent bands, glass balconies, and stilt parking.',
      location: 'Narela, Delhi',
      area: '1,450 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Space Optimization', 'Lighting Design'],
      fullDescription: 'A sleek front elevation crafted for a compact urban plot. A continuous curved timber louver band with an integrated warm LED strip unites all four floors, giving a tall, cohesive silhouette over a dual-car stilt parking bay.'
    },
    {
      image: '/projects/img35.jpg',
      alt: 'Bookmatched Marble Luxury Bathroom',
      badge: '3D Interior',
      title: 'Bookmatched Marble Master Bath',
      shortDesc: 'Statement bookmatched beige-and-black veined marble walls, twin oval mirrors, fluted floating double vanity, and glass rain shower.',
      location: 'Delhi NCR',
      area: '125 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'Wet-Area Detailing', 'Lighting Plan'],
      fullDescription: 'A luxury master bathroom highlighted by dramatic bookmatched marble slabs in the shower zone. Features twin oval mirrors, a fluted floating double vanity with under-counter storage, matte-black fixtures, and recessed illuminated niches.'
    },
    {
      image: '/projects/img39.jpg',
      alt: 'Modern Modular Kitchen & Crockery Unit',
      badge: '3D Interior',
      title: 'Modular Kitchen & Fluted Crockery Unit',
      shortDesc: 'Sage-green and glossy cream cabinetry paired with a backlit fluted-glass tall crockery unit, built-in microwave bay, and linear ceiling lights.',
      location: 'Delhi NCR',
      area: '190 sq. ft.',
      year: '2025',
      scope: ['Modular Kitchen', '3D Interior', 'Lighting Design'],
      fullDescription: 'A calm, modern kitchen and pantry zone combining matte sage-green lower cabinets with high-gloss cream overheads. A dark-framed backlit fluted-glass crockery unit adds visual elegance beside the integrated appliance bay.'
    },
    {
      image: '/projects/img43.jpg',
      alt: 'Teal & Gold Accent Master Bedroom',
      badge: '3D Interior',
      title: 'Teal, Gold & Blush Master Suite',
      shortDesc: 'Floor-to-ceiling teal and white wardrobe with gold handles, curved wavy accent headboard wall, blush upholstered bed, and sleek TV console.',
      location: 'Delhi NCR',
      area: '260 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'Custom Wardrobe', 'Lighting Plan'],
      fullDescription: 'An expressive contemporary bedroom pairing a soothing dusty-teal and white fluted wardrobe with brushed gold pulls. A sculpted wavy wall panel in teal, olive, and gold anchors the plush blush upholstered bed.'
    },
   
    {
      image: '/projects/img80.jpg',
      alt: 'Sculptural Living Room & Curved Wood Wall',
      badge: '3D Interior',
      title: 'Sculptural Living Room & Wave Panel',
      shortDesc: 'Warm glossy walnut wall paneling framing a backlit 3D wave feature panel, curved cream sectional sofa, sculptural lounge chair, and nested coffee tables.',
      location: 'Delhi NCR',
      area: '~420 sq. ft.',
      year: '2026',
      scope: ['3D Interior', 'Feature Wall Design', 'Lighting Plan'],
      fullDescription: 'A refined contemporary drawing room anchored by an arched 3D sculptural wave panel flanked by glossy walnut curves and vertical fluted lighting. Cream upholstery, nested white-and-walnut coffee tables, and an arched backlit display unit complete the luxury lounge.'
    },
    {
      image: '/projects/img81.jpg',
      alt: 'Gupta Residence Sculptural Cone Elevation',
      badge: '3D Elevation',
      title: 'Gupta Residence — Curved Façade Option',
      shortDesc: 'Modern G+2 residence featuring a sweeping curved balcony with warm LED strips, decorative copper-toned sculptural column, fluted wood parapet, and marble-clad ground floor.',
      location: 'Delhi NCR',
      area: '~2,200 sq. ft.',
      year: '2026',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Main Gate Design'],
      fullDescription: 'An expressive alternate exterior elevation for the Gupta Residence. Sweeping curved plaster bands outlined with continuous LED strips wrap the building, anchored by a sculpted copper-finish corner cone feature, dark marble-patterned ground cladding, and a custom laser-cut metal gate.'
    },
    {
      image: '/projects/plotting-gt-road.jpg',
      alt: 'G.T. Road Residential Plotting Layout Plan',
      badge: 'Plotting Plan',
      title: 'G.T. Road Plotting & Master Layout',
      shortDesc: 'Dual-site residential plotting layouts showing 50 to 190 sq. yd. plot divisions, 15\', 18\', and 25\' wide internal roads, and main G.T. Road connectivity.',
      location: 'G.T. Road (Delhi NCR)',
      area: 'Multiple Plots (50–190 sq. yd.)',
      year: '2026',
      scope: ['Master Planning', 'Plotting Layout', 'Road Network Design'],
      fullDescription: 'A comprehensive real estate plotting layout covering two prime parcels off G.T. Road and the Main Road. Designed for optimal land utilization, the plan organizes 50–190 sq. yd. residential plots along clearly demarcated 15\', 18\', and 25\' wide internal access roads.'
    },

{
      image: '/projects/img28.jpg',
      alt: 'Car Accessories & Audio Showroom',
      badge: 'Commercial Interior',
      title: 'Automotive Accessories Showroom',
      shortDesc: 'Industrial charcoal-grey interiors, custom pegboard accessory wall with warm wood border, audio demo bay, and linear track lighting.',
      location: 'Delhi NCR',
      area: '620 sq. ft.',
      year: '2025',
      scope: ['Retail Interior', 'Display Joinery', 'Track Lighting'],
      fullDescription: 'A sharp, industrial-modern retail space designed for an automotive styling and audio showroom. Matte grey finishes, a dedicated speaker demo wall, and a wood-framed pegboard display keep merchandise organized and easy to browse.'
    },
    {
      image: '/projects/small-residence-delhi.jpg',
      alt: 'Small Residence Delhi Floor Plan',
      badge: 'Floor Plan',
      title: 'Small Residence (616.6 sq. ft.)',
      shortDesc: 'Vastu-compliant compact layout with Ground Floor (bike parking, living, kitchen, 1 bedroom) and First Floor with balcony and terrace pergola.',
      location: 'Delhi',
      area: '616.6 sq. ft.',
      year: '2025',
      scope: ['2D Floor Plan', 'Vastu Consultancy', 'Space Planning'],
      fullDescription: 'A smart, Vastu-compliant residential plan tailored for a narrow 616.6 sq. ft. urban plot. The ground floor efficiently integrates bike parking, living room, kitchen, common toilet, and a bedroom, while the first floor adds a balcony and a roof terrace with a pergola.'
    },
    {
      image: '/projects/img15.jpg',
      alt: 'Modern Luxury Villa Elevation',
      badge: '3D Elevation',
      title: 'Contemporary Villa — House No. 07',
      shortDesc: 'Two-storey modern residence with a geometric octagonal balcony, arched stone-clad stairwell, vertical louvers, and warm boundary-wall lighting.',
      location: 'Delhi NCR',
      area: '~3,500 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Boundary Wall Design'],
      fullDescription: 'A contemporary residence blending clean horizontal lines with sculptural curves. Highlights include an octagonal upper balcony, a double-height arched glass stairwell framed in natural stone, vertical louver screens, and a landscaped rooftop terrace.'
    },
    
    {
      image: '/projects/img32.jpg',
      alt: 'Curved Fluted G+3 Building Elevation',
      badge: '3D Elevation',
      title: 'Curved Timber G+3 Residential Façade',
      shortDesc: 'Compact four-storey builder floor with curved fluted wood balcony arches, recessed warm downlights, glass railings, and stilt parking.',
      location: 'Narela, Delhi',
      area: '~1,400 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Lighting Design', 'Space Optimization'],
      fullDescription: 'Designed for a narrow urban plot, this G+3 façade uses sweeping curved timber-clad arches to soften the vertical profile. Warm recessed ceiling lights and sleek black framing accentuate each balcony above the dual-car stilt parking level.'
    },
 
    {
      image: '/projects/img34.jpg',
      alt: 'Veined Marble Luxury Bathroom',
      badge: '3D Interior',
      title: 'Statement Marble & Wood Bath',
      shortDesc: 'Floor-to-ceiling dramatic veined marble walls, floating vanity with wooden drawer, backlit wall niche, and matte-black rain shower.',
      location: 'Delhi NCR',
      area: '~85 sq. ft.',
      year: '2025',
      scope: ['3D Interior', 'Wet-Area Detailing', 'Lighting Plan'],
      fullDescription: 'A sleek modern bathroom wrapped in richly veined white-and-earth marble. Warm wood-toned backlit shower niches and a floating wooden vanity drawer balance the crisp matte-black rain shower fixtures and recessed ceiling lighting.'
    },
    {
      image: '/projects/img40.jpg',
      alt: 'Modern Sage Green & Cream Modular Kitchen',
      badge: '3D Interior',
      title: 'Sage Green & Cream Modular Kitchen',
      shortDesc: 'Straight-line modular kitchen featuring matte sage-green lower cabinets, high-gloss cream overheads, backlit fluted-glass wall units, and under-cabinet LED strips.',
      location: 'Delhi NCR',
      area: '~150 sq. ft.',
      year: '2025',
      scope: ['Modular Kitchen', '3D Interior', 'Lighting Design'],
      fullDescription: 'A clean, modern straight-line kitchen pairing soothing sage-green base cabinetry with glossy cream overhead storage. Dark-framed fluted-glass display cabinets, under-cabinet task lighting, and warm toe-kick strips complete the functional layout.'
    },
   


    {
      image: '/projects/IMG-20261224-WA0040.jpg',
      alt: 'Gupta Residence G+2 Elevation',
      badge: '3D Elevation',
      title: 'Gupta Residence — Modern G+2 Façade',
      shortDesc: 'Contemporary three-storey residence with a sculptural bronze entrance gate, angled LED profile lighting, dark stone accent wall, and rooftop pergola.',
      location: 'Delhi NCR',
      area: '~2,200 sq. ft.',
      year: '2026',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Main Gate Design'],
      fullDescription: 'A striking modern residential façade featuring a grand carved metallic main gate, vertical glass stairwell window, and dramatic diagonal LED profile strip lighting across the top balcony. A landscaped rooftop pergola completes the night-view elevation.'
    },
    {
      image: '/projects/IMG-20261224-WA0044.jpg',
      alt: 'Narrow Plot Elevation Drawing & 3D Render',
      badge: 'Elevation & Drawing',
      title: 'Compact Urban Residence (11\'-4" Front)',
      shortDesc: 'Side-by-side 2D front elevation working drawing and 3D render featuring 3" vertical metal louvers, glass balconies, and recessed warm lighting.',
      location: 'Delhi NCR',
      area: '~1,200 sq. ft.',
      year: '2026',
      scope: ['2D Elevation Drawing', '3D Exterior Render', 'Working Details'],
      fullDescription: 'Designed for a narrow 11\'-4" frontage plot, this package pairs the complete technical front elevation drawing (showing slab levels, glazing, and 3" metal louvers) with a photorealistic 3D night-view render.'
    },
   
    {
      image: '/projects/IMG-20261224-WA0049.jpg',
      alt: 'Modern Luxury Duplex Residence',
      badge: '3D Elevation',
      title: 'Sculptural Screen Duplex Residence',
      shortDesc: 'Two-storey luxury villa elevation with a central parametric wooden screen, fluted timber soffits, integrated LED strip lighting, and grand entry door.',
      location: 'Delhi NCR',
      area: '~3,200 sq. ft.',
      year: '2026',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Landscape Design'],
      fullDescription: 'A refined contemporary residence anchored by a double-height textured wooden entrance door and an illuminated parametric wave screen above. Clean horizontal timber soffits, vertical gold fins, and geometric stone paving tie the front courtyard together.'
    },
    {
      image: '/projects/IMG-20261224-WA0052.jpg',
      alt: 'Modern Villa Elevation Sheet - House 07',
      badge: '3D Elevation',
      title: 'Contemporary Villa — House 07 (Presentation)',
      shortDesc: 'Daylight 3D elevation sheet showcasing the octagonal balcony, vertical louver screen, natural stone stairwell tower, and illuminated boundary wall.',
      location: 'Delhi NCR',
      area: '~3,500 sq. ft.',
      year: '2025',
      scope: ['3D Exterior Elevation', 'Boundary Wall Design', 'Presentation Sheet'],
      fullDescription: 'Daylight architectural presentation view of House No. 07, highlighting the balance between crisp horizontal planes, the distinctive octagonal upper balcony, and the slatted metal entry gate framed by soft boundary-wall landscaping.'
    },
    {
      image: '/projects/IMG-20261224-WA0060.jpg',
      alt: 'Organic Curved Courtyard & Exterior Elevation',
      badge: 'Elevation Design',
      title: 'Curved Courtyard & Vertical Garden',
      shortDesc: 'Sculptural organic arch with patterned stone cladding, lush vertical garden walls, natural flagstone paving, and outdoor seating nook.',
      location: 'Delhi NCR',
      area: '~450 sq. ft.',
      year: '2026',
      scope: ['Exterior Concept', 'Landscape & Courtyard', '3D Visualization'],
      fullDescription: 'An expressive exterior courtyard option blending an organic sweeping arch clad in geometric patterned stone with dense vertical greenery walls and a natural stone water-feature backdrop—creating a serene outdoor lounge.'
    },
  
    {
      image: '/projects/IMG-20261224-WA0062.jpg',
      alt: 'Residence & Suite Interior Views Sheet',
      badge: '3D Interior',
      title: 'Luxury Residence & In-Suite Presentation',
      shortDesc: 'Curated 3D view board featuring the neo-classical drawing room, walnut TV lounge, executive desk zone, and double-height in-suite area.',
      location: 'Delhi NCR',
      area: '~1,800 sq. ft.',
      year: '2026',
      scope: ['3D Interior Design', 'Space Planning', 'Presentation Sheet'],
      fullDescription: 'A four-view interior design presentation uniting warm walnut woodwork, black-and-white marble statement walls, decorative wall mouldings, and sculptural ring chandeliers across living, lounge, and in-suite zones.'
    },
    {
      image: '/projects/IMG-20261224-WA0063.jpg',
      alt: 'Main Office & Ceiling Design Options Sheet',
      badge: 'Office Interior',
      title: 'Executive Office & Ceiling Design Options',
      shortDesc: '3D presentation sheet displaying dual angles of the main executive cabin alongside two illuminated wooden-and-mesh false ceiling options.',
      location: 'Kundli, Haryana',
      area: '~400 sq. ft.',
      year: '2026',
      scope: ['Office Interior', 'Ceiling Design Options', '3D Visualization'],
      fullDescription: 'A design option board for the main executive office, pairing the marble-and-gold-trimmed cabin interiors with two distinct false ceiling concepts incorporating warm timber borders, geometric lighting grids, and integrated cassette AC units.'
    },
    {
      image: '/projects/IMG-20261224-WA0070.jpg',
      alt: 'Double-Height Arched Villa Elevation',
      badge: '3D Elevation',
      title: 'Grand Archway G+1 Residence',
      shortDesc: 'Modern two-storey villa featuring a double-height arched glass foyer, warm concrete grey finish, brass-toned louver screens, and patterned courtyard.',
      location: 'Delhi NCR',
      area: '~3,600 sq. ft.',
      year: '2026',
      scope: ['3D Exterior Elevation', 'Façade Lighting', 'Courtyard Paving'],
      fullDescription: 'A stately modern villa centered around a dramatic double-height arched entrance framed with sleek LED cove lighting. Concrete-grey plaster, decorative jali window accents, curved balcony parapets, and warm soffit lights give the home a timeless presence.'
    }


  ];

  // Prevents background scrolling when a project is opened in the modal
  openProject(project: Project): void {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden'; 
  }

  // Restores background scrolling when the project modal is closed
  closeProject(): void {
    this.selectedProject = null;
    document.body.style.overflow = ''; 
  }
}