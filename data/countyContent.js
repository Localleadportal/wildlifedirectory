'use strict';

const delawareData      = require('./states/delaware/counties.json');
const connecticutData   = require('./states/connecticut/counties.json');
const newHampshireData  = require('./states/new-hampshire/counties.json');
const vermontData       = require('./states/vermont/counties.json');
const rhodeIslandData   = require('./states/rhode-island/counties.json');
const georgiaData       = require('./states/georgia/counties.json');
const tennesseeData     = require('./states/tennessee/counties.json');
const maineData         = require('./states/maine/counties.json');
const massachusettsData = require('./states/massachusetts/counties.json');
const newJerseyData     = require('./states/new-jersey/counties.json');
const newYorkData       = require('./states/new-york/counties.json');
const pennsylvaniaData  = require('./states/pennsylvania/counties.json');
const marylandData      = require('./states/maryland/counties.json');
const virginiaData      = require('./states/virginia/counties.json');
const westVirginiaData  = require('./states/west-virginia/counties.json');
const northCarolinaData = require('./states/north-carolina/counties.json');
const southCarolinaData = require('./states/south-carolina/counties.json');
const floridaData       = require('./states/florida/counties.json');

// Registry: state name → county data file
const stateRegistry = {
  'Delaware':      delawareData,
  'Connecticut':   connecticutData,
  'New Hampshire': newHampshireData,
  'Vermont':       vermontData,
  'Rhode Island':  rhodeIslandData,
  'Georgia':       georgiaData,
  'Tennessee':     tennesseeData,
  'Maine':         maineData,
  'Massachusetts': massachusettsData,
  'New Jersey':    newJerseyData,
  'New York':      newYorkData,
  'Pennsylvania':  pennsylvaniaData,
  'Maryland':      marylandData,
  'Virginia':      virginiaData,
  'West Virginia': westVirginiaData,
  'North Carolina':northCarolinaData,
  'South Carolina':southCarolinaData,
  'Florida':       floridaData,
};

// ---- helpers ----
function cap(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

// ---- Delaware county content ----
function delawareContent(countyName, county, s) {
  const top3cities = county.largest_cities.slice(0, 3).join(', ');
  const top4cities = county.largest_cities.slice(0, 4).join(', ');

  let blockA, blockB, blockC, metaTitle, metaDescription;

  if (countyName === 'New Castle County') {
    blockA = `With a population of ${county.population.toLocaleString()}, New Castle County is Delaware's most populous county and sits about 30 miles south of Philadelphia — putting it squarely in the Philadelphia metro commuter belt. Established in ${county.established}, it covers ${county.region} and includes a mix of dense urban neighborhoods, older suburbs, and fast-growing edge communities stretching south toward Middletown and Bear.`;
    blockB = `The ${county.habitat_type} of New Castle County supports heavy pressure from synanthropic species. Raccoons, gray squirrels, and red foxes move freely between the Brandywine Creek State Park corridor and surrounding residential neighborhoods. Norway rats are a persistent problem in Wilmington's older urban core. ${cap(county.regional_wildlife)}, particularly along the suburban edges of Newark and Bear. ${cap(county.absent_or_rare)}, but white-tailed deer pressure on landscaping and fencing is significant countywide.`;
    blockC = `Our contractor network covers all of New Castle County, including ${top4cities}, and the surrounding unincorporated communities. Proximity to Philadelphia means this market has the density and call volume to support a fully staffed local team.`;
    metaTitle = `Wildlife Removal in New Castle County, Delaware | Wilmington Area Pros`;
    metaDescription = `Licensed wildlife removal in New Castle County, DE. Raccoons, squirrels, bats, and more — serving Wilmington, Newark, Middletown, and surrounding areas. Call for same-day service.`;

  } else if (countyName === 'Kent County') {
    blockA = `Positioned in ${county.region}, Kent County occupies the middle of the Delmarva Peninsula between two major estuaries. Its county seat, ${county.county_seat}, is Delaware's state capital. With a population of ${county.population.toLocaleString()} across a largely rural and agricultural landscape, it draws wildlife pressure from its farm fields, tidal marshes, and scattered woodlots.`;
    blockB = `Kent County's ${county.habitat_type} shape its wildlife profile in ways that differ from both the northern and southern parts of the state. Raccoons and opossums are the most common home-intruding species, with skunks a frequent problem under sheds and porches in Dover and Smyrna. Bombay Hook National Wildlife Refuge and the Little Creek Wildlife Area draw large concentrations of waterfowl and wetland species that sometimes push into adjacent properties. ${cap(county.regional_wildlife)}. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers all of Kent County, from ${top3cities} down through Camden and Harrington and out into the rural townships. Wilmington is the nearest major city to the north, but calls here are handled locally — not dispatched from out of county.`;
    metaTitle = `Kent County Wildlife Control — Serving Dover & Central Delaware`;
    metaDescription = `Find a licensed wildlife removal contractor in Kent County, DE. Local experts serving Dover, Smyrna, and Milford. Raccoons, skunks, opossums, and full exclusion service.`;

  } else if (countyName === 'Sussex County') {
    blockA = `Delaware's southernmost county, Sussex County covers ${county.region}. It's the state's fastest-growing county, with a population of ${county.population.toLocaleString()} spread across beach resort communities, inland farm towns, and coastal wetlands. The nearest regional center outside the county is ${county.nearest_metro}, but much of the county functions independently around its own network of small cities and unincorporated communities.`;
    blockB = `Sussex County's ${county.habitat_type} produces a distinct wildlife mix not found further north. Raccoons are common throughout, but flying squirrels, river otters, and beavers show up regularly in the wetland and pine forest zones around Trap Pond State Park. ${cap(county.regional_wildlife)} — a problem that intensifies in the off-season when vacation properties sit unoccupied for months at a time. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors serving Sussex County cover the full county footprint — from Seaford and Georgetown inland, to Lewes, Rehoboth Beach, and Millsboro on and near the coast. Salisbury, MD is the nearest outside metro, but all Sussex County calls are handled by contractors based within the county.`;
    metaTitle = `Local Wildlife Removal — Sussex County, DE | RemoveWildlifeNow`;
    metaDescription = `Sussex County wildlife removal near Cape Henlopen and Rehoboth Beach. Licensed contractors handle raccoons, bats, and coastal wildlife in Georgetown, Lewes, Seaford, and beyond.`;
  }

  const blockD = `Wildlife intrusion in ${countyName} follows Delaware's two main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}, meaning problems that might subside in colder northern states often continue through winter here.`;
  const blockE = `All wildlife removal in Delaware is overseen by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network operates under a Division nuisance-control permit with a Division-certified operator on staff and adheres to ${s.agency_short} guidelines on species handling.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
}

// ---- Connecticut county content ----
function connecticutContent(countyName, county, s) {
  const top3cities = county.largest_cities.slice(0, 3).join(', ');
  const top4cities = county.largest_cities.slice(0, 4).join(', ');

  let blockA, blockB, blockC, metaTitle, metaDescription;

  if (countyName === 'Fairfield County') {
    blockA = `Bordering New York State along its entire western edge, Fairfield County is Connecticut's most populous county at ${county.population.toLocaleString()} residents, and its most economically powerful. Stamford sits about 35 miles from Manhattan, making the county a core part of the New York metro commuter zone. The county runs from dense Sound-facing cities like Bridgeport and Norwalk up through the affluent inland suburbs of Greenwich, Westport, and Ridgefield. Established in ${county.established}, it's one of the three original Connecticut counties.`;
    blockB = `Norway rats are a defining feature of Fairfield County's urban wildlife load — populations are persistent in Bridgeport's older neighborhoods and along the Norwalk and Stamford waterfront commercial corridors. Devil's Den Preserve anchors a forested interior that pushes raccoons and Eastern chipmunks into manicured properties throughout the affluent inland towns of Greenwich, Westport, and Darien. Bat colonies in the older estate homes of the Gold Coast are a recurring summer exclusion issue, and moles damage the manicured lawns that define the county's residential landscape — generating steady spring-to-fall call volume across every suburban town. Striped skunks are persistent under porches and sheds across the suburban ring. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage runs from the Sound-facing cities of Bridgeport, Norwalk, and Stamford up through Greenwich, Danbury, and the wooded northern interior. The Gold Coast corridor — where older estates sit on large wooded lots — generates elevated exclusion demand given the architectural complexity of the homes and the density of mature tree canopy overhead.`;
    metaTitle = `Wildlife Removal in Fairfield County, CT | Serving Stamford, Greenwich & Bridgeport`;
    metaDescription = `Licensed wildlife removal in Fairfield County, CT. Raccoons, Norway rats, skunks, bats, and moles — serving Bridgeport, Stamford, Norwalk, and Greenwich. CT DEEP-licensed, same-day service.`;

  } else if (countyName === 'Hartford County') {
    blockA = `The Connecticut River cuts through Hartford County from north to south, and the state capital sits near its center. Hartford County is Connecticut's second most populous county at ${county.population.toLocaleString()} residents, anchored by Hartford and ringed by a dense band of suburbs — New Britain, West Hartford, Manchester, and Enfield — that blend into working-class cities and smaller river towns. Established in ${county.established}, it forms the historic and geographic core of the state.`;
    blockB = `Urban Hartford and its older adjacent cities drive consistent Norway rat, raccoon, and striped skunk call volume — the densest urban wildlife load in the state outside New Haven. The wooded traprock ridges west of the river — near Talcott Mountain State Park and Penwood State Park — produce a different mix: fishers are now established across the suburban ring of West Hartford, Manchester, and Glastonbury, generating chicken-coop and outbuilding losses on rural-edge properties. Bat colonies in older Hartford and New Britain homes are a recurring summer call source, and moles damage manicured lawns throughout the river-valley suburbs. Opossums shelter under porches and sheds across the residential housing stock countywide. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Hartford County's full range, from the city of Hartford and New Britain through the suburban ring of West Hartford, Manchester, and Enfield, and out into the rural northwest corner. Hartford is its own regional metro center, so all calls are handled by contractors based in-county.`;
    metaTitle = `Hartford County Wildlife Removal — Serving Hartford, West Hartford & Surrounding Towns`;
    metaDescription = `Find a licensed wildlife removal contractor in Hartford County, CT. Raccoons, fishers, skunks, bats, and moles — serving Hartford, New Britain, West Hartford, and Manchester.`;

  } else if (countyName === 'Litchfield County') {
    blockA = `Connecticut's most rural and forested county occupies the entire northwestern corner of the state. Litchfield County has a population of ${county.population.toLocaleString()} — the smallest of the state's major counties — spread across wooded hill towns, lake communities, and small agricultural villages. Its largest city, Torrington, sits in the Naugatuck River valley. The Housatonic River runs the length of the county, and Mohawk State Forest and the surrounding hills give it a character unlike anywhere else in Connecticut.`;
    blockB = `Litchfield County is the most forested county in Connecticut, and the wildlife removal call mix here reflects that — porcupines damage outbuildings, deck boards, and parked vehicles around camps and rural homes throughout the wooded hill towns, generating calls that require both removal and structural exclusion. Fishers cause regular chicken-coop predation and outbuilding damage on rural homesteads across the Mohawk State Forest and Housatonic State Forest area. Bat colonies in older lake-community homes around Lake Waramaug and Macedonia Brook State Park are a recurring summer issue. Raccoons and Eastern gray squirrels are the baseline residential nuisance throughout Torrington, Winsted, and New Milford, and woodchucks burrow under outbuildings across the small-farm landscape. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractor coverage includes Torrington, Winsted, New Milford, and the smaller lake-area and farm communities throughout the county. Hartford is about 30 miles to the east, Waterbury about 20 miles south — but Litchfield County calls are handled locally given its distinct wildlife and terrain.`;
    metaTitle = `Litchfield County Wildlife Removal | NW Connecticut Forest Wildlife Pros`;
    metaDescription = `Licensed wildlife removal in Litchfield County, CT — the state's most forested county. Fishers, porcupines, raccoons, and bats. Serving Torrington, Winsted, and New Milford.`;

  } else if (countyName === 'Middlesex County') {
    blockA = `Where the Connecticut River meets Long Island Sound, Middlesex County runs from inland river towns like Middletown and Portland down to shoreline communities including Old Saybrook, Clinton, and Essex. It's Connecticut's smallest county by population at ${county.population.toLocaleString()}, established in ${county.established}, and occupies a transitional zone between the Hartford metro to the north and the New Haven metro to the west.`;
    blockB = `The lower Connecticut River estuary and Hammonasset Beach State Park create a distinct wetland wildlife zone at the county's southern end. Muskrat and beaver pressure is concentrated along the river corridor, Canada goose populations cause persistent damage on shoreline lawns and waterfront properties, and older summer homes along the Sound face recurring bat colony issues in roof and wall cavities. Inland, raccoons, Eastern gray squirrels, and striped skunks are the dominant residential nuisance species, and moles damage manicured lawns throughout the Middletown, Cromwell, and Old Saybrook neighborhoods. Red foxes routinely shelter under decks and outbuildings in the wooded eastern townships. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractor coverage spans Middletown and the central river towns, through the smaller Sound-facing communities of Old Saybrook, Clinton, and Essex, and into the rural eastern portion of the county. Hartford is about 20 miles north and New Haven about 25 miles west, but Middlesex County service is handled locally.`;
    metaTitle = `Middlesex County, CT Wildlife Removal — Old Saybrook, Middletown & River Towns`;
    metaDescription = `Licensed wildlife removal in Middlesex County, CT. Bats, beavers, raccoons, and moles along the Connecticut River and Long Island Sound. Serving Middletown, Old Saybrook, and Essex.`;

  } else if (countyName === 'New Haven County') {
    blockA = `Stretching from Long Island Sound north to the Waterbury plateau, New Haven County holds ${county.population.toLocaleString()} residents across a compressed geography of urban neighborhoods, older industrial cities, and Sound-facing shoreline towns. Yale University anchors New Haven on the coast; Waterbury — a former brass manufacturing hub — sits 20 miles inland. Meriden, West Haven, and Hamden fill the suburban middle, while Milford and Orange line the Sound to the west. Established in ${county.established}, it is one of Connecticut's three original counties.`;
    blockB = `Norway rat pressure is a defining characteristic of New Haven County's urban wildlife load — particularly in the older three-decker neighborhoods of New Haven and the post-industrial blocks of Waterbury. The traprock ridges of Sleeping Giant State Park and West Rock Ridge State Park rise abruptly from suburban Hamden and Cheshire, channeling raccoons and striped skunks directly into residential backyards year-round. Opossums and skunks are persistent under porches and sheds throughout the mid-county suburbs, bat colonies in older homes from West Haven through Milford generate consistent summer exclusion calls, and moles damage manicured lawns across the suburban housing stock from Hamden through Cheshire and Meriden. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers the full county, with heaviest demand in New Haven, Waterbury, Hamden, and Milford. The Sound-facing towns from West Haven through Milford generate additional calls around bat colonies in older vacation and year-round homes. New York City is about 80 miles southwest, but this county's call volume is entirely local.`;
    metaTitle = `New Haven County Wildlife Removal | Serving New Haven, Waterbury & Milford CT`;
    metaDescription = `Licensed wildlife removal in New Haven County, CT. Rat control in New Haven and Waterbury, raccoon, skunk, and mole control throughout the county. CT NWCO-licensed. Same-day service available.`;

  } else if (countyName === 'New London County') {
    blockA = `Along Connecticut's southeastern coast, New London County runs from the Mystic and Groton area west to the Rhode Island state line. The county's ${county.population.toLocaleString()} residents are spread across the shoreline city of New London, the Naval Submarine Base community of Groton, smaller coastal towns like Stonington and East Lyme, and the inland city of Norwich. Pachaug State Forest — the largest state forest in Connecticut — covers much of the county's northern interior.`;
    blockB = `Shoreline properties along the Mystic River estuary and Bluff Point State Park face regular pressure from beavers and muskrats along the river corridors, while the large Pachaug forest creates conditions for fishers that move regularly into the surrounding rural towns and cause occasional chicken-coop predation. The coastal vacation property corridor from Stonington through East Lyme sees elevated bat and raccoon activity, particularly in structures that sit empty during winter. Striped skunks and red foxes are the baseline residential nuisance throughout Norwich, New London, and Groton, and Canada goose populations cause property conflicts on waterfront lawns and parks. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans from Norwich and New London on the Thames River through Groton, Stonington, and the coastal communities, and north into the rural towns bordering the Pachaug forest. Providence, RI is about 50 miles east and Hartford about 50 miles northwest, but all New London County calls are handled locally.`;
    metaTitle = `New London County Wildlife Control — Groton, Mystic & Southeast CT`;
    metaDescription = `Licensed wildlife removal in New London County, CT. Beavers, fishers, raccoons, and bats — serving Norwich, New London, Groton, Stonington, and East Lyme.`;

  } else if (countyName === 'Tolland County') {
    blockA = `Home to the University of Connecticut in Mansfield, Tolland County covers the north-central and northeastern interior of the state. Its population of ${county.population.toLocaleString()} is distributed across small cities like Vernon and Stafford, university-area communities, and rural townships with significant forest cover. Hartford lies about 20 miles to the southwest, making much of the county a commuter area while retaining a strongly rural character in its northern and eastern sections.`;
    blockB = `Rolling wooded hills, small dairy farms, and lake-area communities define Tolland County's habitat. University-area neighborhoods in Mansfield see heavy raccoon and striped skunk pressure around student housing, with the same urban-edge species concentrated in Vernon and Stafford. Shenipsit State Forest and Nipmuck State Forest provide core habitat for fishers, which are now common enough to cause regular chicken-coop and outbuilding damage in suburban and semi-rural neighborhoods. Bat colonies in older homes throughout Coventry, Ellington, and the rural townships are a recurring summer call source, and porcupines occur in the more wooded hill towns and cause occasional outbuilding damage. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractor coverage includes Mansfield, Vernon, Stafford, and Tolland, along with Coventry, Ellington, and the smaller towns throughout the county. Hartford is the nearest metro center, but Tolland County's wildlife profile — particularly the fisher and porcupine pressure in the wooded hill towns — requires contractors with specific local experience.`;
    metaTitle = `Tolland County Wildlife Removal — Serving Mansfield, Vernon & North-Central CT`;
    metaDescription = `Licensed wildlife removal in Tolland County, CT. Fishers, raccoons, bats, and porcupines — serving Mansfield, Vernon, Stafford, and the UConn area. CT NWCO-licensed contractors.`;

  } else if (countyName === 'Windham County') {
    blockA = `Known locally as the "Quiet Corner," Windham County is Connecticut's most rural county and its least populated at ${county.population.toLocaleString()} residents. It occupies the entire northeastern corner of the state, bordered by Massachusetts to the north and Rhode Island to the east. Small mill cities like Killingly, Putnam, and Windham sit alongside farm towns and wooded townships that see relatively little development pressure compared to the rest of Connecticut. Worcester, MA is the nearest outside metro at about 30 miles northeast.`;
    blockB = `Windham County's extensive Goodwin and Natchaug State Forests, combined with its low development density, support a wildlife removal call profile more typical of northern New England than southern Connecticut. Fishers are widespread throughout the rural townships — chicken-coop predation and outbuilding damage are routine across the small-farm landscape — and porcupines cause regular structural damage at camps and rural homes in the wooded interior. The Quinebaug River corridor concentrates beaver activity, with beaver dams flooding farmland, driveways, and culverts throughout the river towns. Rural barns and outbuildings throughout the Quiet Corner host bat colonies and raccoon families, and Eastern gray squirrels intrude into attics across the older mill-town housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractor coverage spans the county's full area — from Killingly and Putnam in the east through Windham and Plainfield in the center, and north into Thompson and Woodstock near the Massachusetts line. The rural character of the county and the prevalence of older farm structures means wildlife problems here often require more extensive exclusion work than in more suburban counties.`;
    metaTitle = `Windham County Wildlife Removal — CT's Quiet Corner | Fisher, Porcupine & Raccoon Control`;
    metaDescription = `Licensed wildlife removal in Windham County, CT. Fishers, porcupines, raccoons, beavers, and bats in rural northeastern CT — serving Killingly, Putnam, Windham, and Thompson.`;
  }

  const blockD = `Wildlife intrusion in ${countyName} follows Connecticut's two primary pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor} — and older New England homes with their balloon-frame construction and stone foundations give wildlife more entry opportunities than newer builds elsewhere in the country.`;
  const blockE = `All commercial wildlife removal in Connecticut is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds a valid CT NWCO license and follows CT DEEP Wildlife Division protocols on species-specific handling; Connecticut prohibits relocating rabies-vector species, so animals are evicted, released on site, or dispatched under DEEP rules.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
}

// ---- New Hampshire county content ----
function newHampshireContent(countyName, county, s) {
  const top3cities = county.largest_cities.slice(0, 3).join(', ');
  const top4cities = county.largest_cities.slice(0, 4).join(', ');

  let blockA, blockB, blockC, metaTitle, metaDescription;

  if (countyName === 'Rockingham County') {
    blockA = `Southeastern New Hampshire's most developed and densely populated county, Rockingham County runs from the Massachusetts border north to the Great Bay estuary and east to the state's 18-mile Atlantic coastline. Its ${county.population.toLocaleString()} residents are spread across fast-growing commuter towns — Derry, Salem, and Londonderry carry most of the Boston-area traffic — alongside the older seacoast cities of Portsmouth and Exeter with their colonial-era building stock. Established in ${county.established}, it's one of New Hampshire's five original counties.`;
    blockB = `Bat colonies in the older building stock of Portsmouth and Exeter are one of the county's most distinctive wildlife problems — colonial and Federal-era structures with masonry gaps and unscreened soffits provide ideal roost sites, and summer exclusion calls are a consistent part of the seacoast market. The Great Bay estuary and Odiorne Point State Park create coastal corridors that funnel red foxes into adjacent suburban neighborhoods, where they routinely shelter under decks and outbuildings. Raccoons and striped skunks are persistent in the commuter towns of Derry, Salem, and Londonderry, and moles damage manicured lawns throughout the county's residential developments — a steady call source from spring through fall. House mice surge into homes countywide every fall as cold weather sets in. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors cover all of Rockingham County, from Derry and Salem near the Massachusetts line through Londonderry, Hampton, and Portsmouth on the coast. Boston is about 50 miles south of Portsmouth, which means the county operates within reach of regional-scale contractors — but local knowledge of the seacoast's older building types remains a significant advantage.`;
    metaTitle = `Wildlife Removal in Rockingham County, NH | Serving Derry, Salem & Portsmouth`;
    metaDescription = `Licensed wildlife removal in Rockingham County, NH. Raccoons, skunks, bats, and moles in suburban yards — serving Derry, Salem, Londonderry, Portsmouth, and Hampton. NH WCO-licensed.`;

  } else if (countyName === 'Hillsborough County') {
    blockA = `Manchester and Nashua — New Hampshire's two largest cities — both sit in Hillsborough County, making it the most populous county in the state at ${county.population.toLocaleString()} residents. Manchester anchors the county center along the Merrimack River; Nashua sits at the Massachusetts border about 18 miles to the south. Between them, bedroom communities like Bedford, Merrimack, and Hudson have grown rapidly as housing pressure pushes residents north from the Boston area. The county holds more than a quarter of New Hampshire's entire population, established as a county in ${county.established}.`;
    blockB = `Urban Manchester and Nashua generate consistent Norway rat, raccoon, and striped skunk call volume from their older neighborhoods and commercial corridors. Bear Brook State Park on the county's eastern edge provides core habitat for fishers that have moved steadily into surrounding suburban backyards — fisher cats are widely reported in residential yards across the county, a pattern that has intensified over the past decade. Bat colonies in the older homes of Manchester and Nashua are a recurring summer call source, and moles damage manicured lawns across the Bedford, Merrimack, and Hudson commuter suburbs throughout the spring-to-fall season. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans the full county — from Manchester and Nashua through the suburban ring of Merrimack, Hudson, and Bedford, and west into the more rural fringe towns. Boston is about 50 miles south of Nashua, and the county's wildlife call volume is driven by its dense urban and suburban core.`;
    metaTitle = `Hillsborough County Wildlife Control — Manchester, Nashua & Southern NH`;
    metaDescription = `Licensed wildlife removal in Hillsborough County, NH. Fisher cats, raccoons, Norway rats, bats, and moles — serving Manchester, Nashua, Merrimack, and Hudson. NH WCO-licensed contractors.`;

  } else if (countyName === 'Merrimack County') {
    blockA = `Concord, New Hampshire's state capital, sits at the geographic and political center of Merrimack County. Established in ${county.established}, the county runs along the Merrimack River valley and occupies a transitional zone between the heavily developed southern tier and the more rural counties to the north and west. Its population of ${county.population.toLocaleString()} is concentrated in and around Concord, with smaller cities like Franklin and Boscawen downstream and quieter rural towns extending into the surrounding hills toward Mount Kearsarge.`;
    blockB = `Beaver dam and flooding problems are common along the Merrimack's smaller tributaries throughout the county, requiring both removal and ongoing dam management. Bear Brook State Park and Mount Kearsarge State Forest Park support fisher populations that have expanded steadily into Concord's residential edge and the surrounding river-valley towns, where they cause occasional chicken-coop and outbuilding damage. Raccoons and Eastern gray squirrels are the baseline residential nuisance species throughout the county, bat colonies in older Concord homes are a recurring summer call source, and moles damage lawns across the developed neighborhoods of Concord, Franklin, and Hooksett. ${cap(county.absent_or_rare)}.`;
    blockC = `Service runs through Concord and the river-valley communities of Franklin, Boscawen, Hooksett, Bow, and Pembroke. Manchester is about 20 miles south and is the nearest major population center, but Merrimack County's distinct mix of state-capital urban area and rural upland means locally based contractors are better suited than metro-dispatched services.`;
    metaTitle = `Local Wildlife Removal — Merrimack County, NH | Concord & Surrounding Towns`;
    metaDescription = `Licensed wildlife removal in Merrimack County, NH. Raccoons, beavers, bats, fishers, and moles — serving Concord, Franklin, Hooksett, and Bow. NH Fish and Game licensed.`;

  } else if (countyName === 'Strafford County') {
    blockA = `Sandwiched between New Hampshire's seacoast and the Lakes Region, Strafford County covers the southeastern interior of the state. Dover is the county seat and its largest city; Rochester is second-largest; and Durham hosts the University of New Hampshire, which generates its own distinct wildlife dynamic. At ${county.population.toLocaleString()} residents, the county has grown steadily as development pressure spreads inland from the Portsmouth corridor, established as a county in ${county.established}.`;
    blockB = `University neighborhoods in Durham see unusually heavy raccoon and striped skunk pressure — student housing density, outdoor dining debris, and limited wildlife deterrence create ideal conditions for urban-adapted species. The Bellamy River Wildlife Management Area and the Cocheco River corridor channel red foxes through the residential zones of Dover, Rochester, and Somersworth, where they routinely shelter under decks and outbuildings. Bat colonies in older homes throughout Dover and Rochester are a recurring summer call source, and moles damage manicured lawns across the residential housing stock countywide. Norway rats are persistent in older Rochester commercial blocks. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors cover Dover, Rochester, Somersworth, Durham, Barrington, and Farmington, along with the rural towns connecting the county to the Lakes Region. Portsmouth is about 15 miles east of Dover and is the nearest seacoast hub.`;
    metaTitle = `Wildlife Removal in Strafford County, NH | Dover, Rochester & Durham`;
    metaDescription = `Licensed wildlife removal in Strafford County, NH. Raccoons near UNH, skunks, bats, and moles in residential lawns — serving Dover, Rochester, Somersworth, and Durham.`;

  } else if (countyName === 'Cheshire County') {
    blockA = `From the slopes of Mount Monadnock south to the Massachusetts line and west to the Connecticut River, Cheshire County covers the southwestern corner of New Hampshire. Keene is the county's dominant city, serving as the commercial center for the Monadnock region. At ${county.population.toLocaleString()} residents across a mix of small towns, hill farms, and river communities, it's one of the less densely populated counties in the southern half of the state — and the transition point where the state's suburban character gives way to something considerably more rural, established as a county in ${county.established}.`;
    blockB = `Porcupines are the defining structural-damage nuisance in Cheshire County's rural hill towns — outbuildings, deck boards, and parked vehicles around camps and second homes are routinely targeted, and porcupine pressure is more pronounced here than in the more developed counties to the south and east. Bat colonies in older Keene and Monadnock-area homes are a recurring summer call source, and fishers cause regular chicken-coop and outbuilding damage on rural homesteads — Pisgah State Park provides significant source habitat along the county's southern tier. Raccoons, striped skunks, and Eastern gray squirrels round out the standard residential nuisance picture, and woodchucks burrow under sheds and barn foundations across the small-farm landscape. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Keene and the surrounding Monadnock-region towns of Swanzey, Jaffrey, Walpole, and Winchester. Brattleboro, VT is about 20 miles west and Manchester about 60 miles east, making local contractors essential for timely response.`;
    metaTitle = `Cheshire County, NH Wildlife Removal | Monadnock Region & Keene Area`;
    metaDescription = `Licensed wildlife removal in Cheshire County, NH. Porcupines, raccoons, fishers, and bats in the Monadnock region — serving Keene, Swanzey, Jaffrey, and Walpole.`;

  } else if (countyName === 'Grafton County') {
    blockA = `Sprawling across western New Hampshire from the Connecticut River to the spine of the White Mountains, Grafton County is one of the largest counties in New England by land area. Lebanon and Hanover — home to Dartmouth College — anchor the county's Upper Valley population of ${county.population.toLocaleString()}, while resort and gateway communities like Lincoln, Franconia, and Littleton occupy the mountain interior to the north. Established in ${county.established}, the county encompasses Franconia Notch State Park, vast sections of White Mountain National Forest, and some of the most dramatic terrain in the Northeast.`;
    blockB = `Grafton County's steep mountain terrain, Upper Valley college communities, and resort-property mix produce a wildlife removal demand profile dominated by seasonal-occupancy issues. Vacation homes throughout Lincoln, Franconia, and the surrounding mountain communities see heavy bat and overwintering-rodent activity during the long off-season stretches when properties sit unused for months. Fishers cause regular chicken-coop and outbuilding damage at rural Upper Valley homesteads, and porcupines target wooden deck boards and outbuilding components throughout the mountain communities — both species widespread thanks to White Mountain National Forest and Franconia Notch State Park source habitat. House mice surge into year-round Lebanon and Hanover homes every fall, and red squirrels chew their way into attics throughout the older mountain housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage includes Lebanon, Hanover, Plymouth, Littleton, Bristol, and Lincoln, along with the mountain and river communities throughout the county. The Lebanon-Hanover area functions as its own regional hub; Manchester is about 70 miles southeast.`;
    metaTitle = `White Mountains Wildlife Removal — Grafton County, NH | Lebanon & Hanover`;
    metaDescription = `Licensed wildlife removal in Grafton County, NH. Bats, raccoons, fishers, and porcupines in the White Mountains area — serving Lebanon, Hanover, Plymouth, and Littleton.`;

  } else if (countyName === 'Belknap County') {
    blockA = `Built around Lake Winnipesaukee, the largest lake in New Hampshire, Belknap County is the heart of the state's Lakes Region. Laconia is the county seat; Gilford, Meredith, and Alton are major lakeshore communities. At ${county.population.toLocaleString()} full-time residents, the county's winter population understates its summer footprint considerably — seasonal residents and visitors push the active population far higher from May through September, and that influx drives a corresponding spike in wildlife conflict calls at camp properties and vacation homes.`;
    blockB = `Lakeshore vacation properties around Lake Winnipesaukee are among the most wildlife-prone structures in the state. Bats roost in attic spaces of seasonal homes that sit unventilated for months; raccoons exploit screened porches and unsecured decks; and Norway rats are a steady issue at camp properties with stored food and unsecured trash. Gunstock Mountain and Belknap Mountain State Forest provide habitat for fishers and porcupines that move regularly into lakeshore communities, causing occasional outbuilding damage. Overwintering rodents — primarily house mice and Eastern gray squirrels — are a persistent issue in camps that go uninspected from October through May, and moles damage manicured lawns at year-round residences and second-home properties throughout Gilford and Meredith. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors serve Laconia, Gilford, Meredith, Belmont, Tilton, and Alton, along with the smaller lakeshore communities throughout the county. Concord is about 30 miles south and is the nearest administrative center.`;
    metaTitle = `Lake Winnipesaukee & Lakes Region Wildlife Removal | Belknap County NH`;
    metaDescription = `Wildlife removal in Belknap County, NH. Bats, raccoons, moles, and overwintering rodents at seasonal homes — serving Laconia, Gilford, Meredith, and the Lakes Region.`;

  } else if (countyName === 'Carroll County') {
    blockA = `On the eastern side of the White Mountains, Carroll County covers the mountain valleys and lake communities stretching from White Mountain National Forest to the Maine border. Conway and North Conway anchor the county's most active commercial corridor; Wolfeboro on Lake Winnipesaukee's eastern shore is its most prominent lake community. At ${county.population.toLocaleString()} year-round residents, the county's actual population swells substantially during summer and fall foliage season — North Conway is one of the most visited destinations in New England, and that tourism footprint shapes the county's wildlife conflict profile in ways unique to this part of the state.`;
    blockB = `Vacation-property wildlife issues are the defining management reality in Carroll County. The Conway and North Conway corridor generates constant raccoon, bat, and overwintering-rodent activity at short-term rentals, restaurant areas, and seasonal homes — demand runs from spring through November and again through the off-seasons when properties sit empty. Fishers cause regular chicken-coop predation and outbuilding damage in the Ossipee Valley and the rural townships, and porcupines target wooden deck structures and outbuilding components throughout the forested interior communities. White Mountain National Forest and Mount Chocorua provide an effectively unlimited reservoir of source habitat for these species, keeping residential and commercial wildlife pressure consistently high throughout the year. Red squirrels chew into older attic spaces across the county's seasonal housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans Conway, Wolfeboro, Ossipee, Wakefield, Tamworth, and Tuftonboro, along with the smaller mountain and lake-area communities. Portland, ME is about 60 miles east and Concord about 70 miles south — both require significant travel, underscoring the value of locally based contractors.`;
    metaTitle = `Carroll County NH Wildlife Removal | Eastern White Mountains & Conway Area`;
    metaDescription = `Licensed wildlife removal in Carroll County, NH. Bats, raccoons, fishers, and porcupines in the eastern White Mountains — serving Conway, Wolfeboro, Ossipee, and Tamworth.`;

  } else if (countyName === 'Sullivan County') {
    blockA = `Following the Connecticut River south from Grafton County, Sullivan County occupies western New Hampshire's quieter middle tier. Claremont is the county's largest city, sitting on the river; Newport serves as the county seat inland. At ${county.population.toLocaleString()} residents established in ${county.established}, it's one of New Hampshire's smaller counties by population, shaped by former mill-town economies along the river and wooded hills extending east toward Lake Sunapee and Pillsbury State Park.`;
    blockB = `The Connecticut River floodplain and its Sullivan County tributaries produce consistent beaver dam and flooding issues that affect agricultural land, culverts, and road drainage in the river towns — particularly around Charlestown and Cornish, where ongoing dam management is a steady contractor workload. The Sunapee resort community is a separate pressure zone: seasonal camps and lake homes near Mount Sunapee State Park and Lake Sunapee experience consistent bat colony issues and overwintering-rodent activity during the off-season when properties sit empty. Fishers are common in the wooded interior hills and cause occasional chicken-coop losses at rural homesteads, porcupines damage outbuildings and deck boards across the camp communities, and raccoons and striped skunks are the baseline residential nuisance throughout Claremont and Newport. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage runs from Claremont on the river east through Newport and Charlestown, up to the Sunapee resort corridor, and into the smaller hill townships throughout the county. Sitting roughly equidistant between Lebanon to the north and Concord to the east, Sullivan County lacks a dominant metro anchor — which is exactly why a contractor based in the county matters more here than elsewhere.`;
    metaTitle = `Sullivan County, NH Wildlife Removal | Claremont, Newport & Sunapee Area`;
    metaDescription = `Licensed wildlife removal in Sullivan County, NH. Beavers, bats, raccoons, and fishers along the Connecticut River and Sunapee area — serving Claremont, Newport, and Charlestown.`;

  } else if (countyName === 'Coos County') {
    blockA = `Everything north of the White Mountains is Coos County — roughly 1,800 square miles of working timberland, mountain terrain, and small mill towns that make it the most remote county in New Hampshire and one of the most sparsely populated in New England. Its ${county.population.toLocaleString()} residents are distributed across Berlin, Gorham, Lancaster, Colebrook, and dozens of small townships, many of which have lost population steadily over recent decades. The Connecticut Lakes near Pittsburg define the Quebec border at the state's northern tip. Mount Washington — the highest peak in the Northeast — rises from the county's southern edge.`;
    blockB = `Coos County's wildlife removal demand is shaped entirely by its remote, working-timberland character — and almost entirely by species that thrive in northern forest. Beavers flood roads, drainage culverts, and low-lying camp properties throughout the Great North Woods, and ongoing dam management is one of the most consistent service requirements in the region. Fishers and porcupines are a year-round nuisance around older agricultural outbuildings and remote camp structures, damaging stored gear, deck boards, and wooden building components. Bat colonies are routine in older mill-town homes and farmhouses across Berlin, Lancaster, Gorham, and Colebrook, and red squirrels chew their way into attic spaces in the same buildings. Muskrats are persistent along the wetland margins of the Connecticut Lakes and the Connecticut River headwaters. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Berlin, Gorham, Lancaster, Colebrook, Whitefield, and Pittsburg, along with the remote townships in between. Portland, ME and Concord are each more than 100 miles away, making locally based coverage essential for timely response throughout the county.`;
    metaTitle = `North Country Wildlife Removal — Coos County, NH | Great North Woods`;
    metaDescription = `Licensed wildlife removal in Coos County, NH. Beavers, fishers, porcupines, and bats in the Great North Woods — serving Berlin, Gorham, Lancaster, and Colebrook.`;
  }

  const blockD = `Wildlife intrusion in ${countyName} follows New Hampshire's three main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
  const blockE = `All commercial wildlife trapping in New Hampshire is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds a valid NH Wildlife Control Operator license (Level II, the level required for work done for hire) and operates in compliance with NH Fish and Game protocols on species-specific handling.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
}

// ---- Vermont county content ----
function vermontContent(countyName, county, s) {
  let blockA, blockB, blockC, metaTitle, metaDescription;

  if (countyName === 'Addison County') {
    blockA = `Champlain Valley farmland runs along Addison County's western side, backing up against the eastern slope of the Green Mountains and the Bread Loaf Wilderness. The county stretches from the Lake Champlain shoreline through Middlebury — its largest city and home to Middlebury College — east into Green Mountain National Forest. With ${county.population.toLocaleString()} residents established in ${county.established}, it's a working agricultural county with strong dairy traditions on the valley floor and increasingly wild conditions as the terrain rises east.`;
    blockB = `Dairy operations around Middlebury and Vergennes create persistent raccoon, skunk, and Norway rat pressure at barns, silos, and grain-storage areas — agricultural structures attract these species at predictable intervals and without active management the damage to farm infrastructure compounds. Woodchucks burrow under sheds and outbuildings throughout the valley farms, undermining foundations and creating ongoing exclusion work. Mount Abraham and the Bread Loaf Wilderness provide source habitat for fishers that move regularly into rural neighborhoods across the county. Bat colonies in older barns and farmhouses are a recurring summer maternity-season issue, and Eastern gray squirrels intrude into attics and soffits across both the valley and the upland farms. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors cover Addison County's full range — from Middlebury and Vergennes on the valley floor through Bristol and Brandon east toward the mountains. Burlington is about 35 miles north and serves as the nearest major metro hub.`;
    metaTitle = `Wildlife Removal in Addison County, VT | Middlebury & Champlain Valley`;
    metaDescription = `Licensed wildlife removal in Addison County, VT. Raccoons on dairy farms, fishers, bats, and woodchucks — serving Middlebury, Vergennes, Bristol, and Brandon.`;

  } else if (countyName === 'Bennington County') {
    blockA = `Vermont's southwesternmost county sits at the junction of three states — New York borders it to the west and Massachusetts to the south. Bennington is the county seat and largest city; Manchester is the other major commercial center, known for outlet shopping and proximity to Mount Equinox. At ${county.population.toLocaleString()} residents established in ${county.established}, the county mixes historic mill towns, ski communities, and Green Mountain National Forest across its eastern portions.`;
    blockB = `Vacation properties along Mount Equinox and through the ski resort towns see heavy bat colony pressure in roof and wall cavities — older second homes with masonry gaps and unscreened soffits provide ideal roost sites, and overwintering rodents are equally persistent in the same structures during long off-season vacancies. Porcupines are an established nuisance at outbuildings, deck boards, and wooden vehicle components throughout the rural towns — a species that causes significant structural damage and is more common here than in the more open Champlain Valley counties. Raccoons, striped skunks, and fishers complete the county's regular nuisance picture, and Norway rats are a steady issue in Bennington's older commercial blocks. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Bennington, Manchester, Pownal, Arlington, and Dorset, along with the ski-area communities in the county's eastern portion. Albany, NY is about 35 miles west and is the nearest outside metro center.`;
    metaTitle = `Bennington County Wildlife Control — Manchester, VT & Southwest Vermont`;
    metaDescription = `Wildlife removal in Bennington County, VT. Bats, porcupines, and raccoons in the Manchester area and Battenkill valley. Nuisance work by licensed Vermont trappers.`;

  } else if (countyName === 'Caledonia County') {
    blockA = `St. Johnsbury serves as the commercial hub for the Northeast Kingdom's western flank, and Caledonia County radiates outward from it into rolling forested hills, small farms, and working timberlands that define this stretch of northeastern Vermont. Established in ${county.established} with a current population of ${county.population.toLocaleString()}, the county spans between the Connecticut River valley on its eastern edge and Groton State Forest and Willoughby State Forest to the north. Burlington is about 75 miles to the west — distant enough that the region functions largely as its own rural economy.`;
    blockB = `Working timberland defines Caledonia County's character and its residential wildlife pressure profile. Older farmhouses and barns throughout the Northeast Kingdom host bat colonies through the summer maternity season — small colonies now, since white-nose syndrome collapsed the region's little brown bat population, and every roost is handled as protected — and raccoon families in outbuildings are a persistent year-round issue. Fishers cause regular chicken-coop predation and damage to remote outbuildings throughout Lyndon, Hardwick, and Danville — a service call profile distinct from southern Vermont. Beaver dams flood culverts, driveways, and low-lying farmland across the county, and ongoing dam management is a steady part of the local contractor workload. Porcupines target wooden deck boards and outbuildings at camps and rural homes, and red squirrels chew their way into attics throughout the older housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors serve St. Johnsbury, Lyndon, Hardwick, Danville, and Barnet, along with the rural townships throughout the county. Burlington is about 75 miles west, making locally based coverage the only practical option for timely response.`;
    metaTitle = `Northeast Kingdom Wildlife Removal | Caledonia County, VT`;
    metaDescription = `Licensed wildlife removal in Caledonia County, VT. Fishers, porcupines, beavers, and bat colonies in the Northeast Kingdom — serving St. Johnsbury, Lyndon, and Hardwick.`;

  } else if (countyName === 'Chittenden County') {
    blockA = `Burlington is Vermont's largest city, and Chittenden County — the state's most populous at ${county.population.toLocaleString()} residents — runs along Lake Champlain's eastern shore from the city outward into a dense ring of suburbs: South Burlington, Colchester, Essex, and Williston. Established in ${county.established}, the county has an urban character distinct from the rest of Vermont, with the development density and wildlife pressure you'd expect from a mid-sized New England metro. Montreal is about 95 miles north; Boston about 225 miles south.`;
    blockB = `The Burlington metro drives a wildlife call profile more typical of southern New England than the rest of Vermont. Raccoons and striped skunks are the dominant suburban nuisance species, common in every Chittenden County town and consistently present in Burlington's South End and New North End neighborhoods. Norway rats are a recurring issue in Burlington's urban core and commercial areas near the waterfront. Lakeshore properties along Lake Champlain — from Burlington's shoreline through Colchester and into the smaller communities — see recurrent bat colony issues in older structures, particularly those with unscreened soffits and masonry gaps. House mice surge into homes countywide every fall as cold weather sets in, and red foxes show up under decks and outbuildings in the more wooded suburban townships. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Chittenden County — Burlington, South Burlington, Colchester, Essex, Williston, and Winooski, along with the rural eastern townships. Burlington is its own regional metro center; Montreal is the nearest major international city at about 95 miles north.`;
    metaTitle = `Burlington & Chittenden County, VT Wildlife Removal | Licensed Pros`;
    metaDescription = `Licensed wildlife removal in Chittenden County, VT. Raccoons, skunks, Norway rats, and bat colonies — serving Burlington, South Burlington, Colchester, and Essex.`;

  } else if (countyName === 'Essex County') {
    blockA = `Fewer than 6,200 people live in Essex County — Vermont's least populated county and one of the most sparsely settled in New England. The county occupies the extreme northeastern corner of the state, bordered by Quebec to the north, New Hampshire to the east, and vast working timberlands on all other sides. Island Pond is the largest community; Guildhall is the county seat on the Connecticut River. St. Johnsbury, about 35 miles south, is the nearest population center with commercial services.`;
    blockB = `Essex County's wildlife removal demand is shaped entirely by its forested, remote character — and almost entirely by species that thrive in working timberland. Beavers flood roads, drainage culverts, and low-lying camp properties throughout the county's many wetland zones, including within the Nulhegan Basin section of the Silvio O. Conte National Fish and Wildlife Refuge — and ongoing dam management is one of the most consistent service requirements in the region. Fishers and porcupines are a year-round nuisance at hunting camps and seasonal cabins, damaging stored gear, deck structures, and wooden outbuilding components. Bat colonies are routine in older agricultural barns and remote camp structures, and red squirrels chew through wood and intrude into attic spaces in the same buildings. Muskrats are persistent along the wetland margins of the Connecticut River headwaters. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Island Pond, Concord, Lunenburg, Canaan, and Guildhall, along with the remote townships throughout the county. St. Johnsbury is about 35 miles south and is the nearest population center — distances here and the county's limited year-round population make locally aware contractors essential.`;
    metaTitle = `Essex County VT Wildlife Removal — Northeast Kingdom's Most Remote County`;
    metaDescription = `Wildlife removal in Essex County, VT. Beavers, fishers, porcupines, and bats in Vermont's most remote county — serving Island Pond, Lunenburg, and Canaan.`;

  } else if (countyName === 'Franklin County') {
    blockA = `Pressed against the Canadian border in northwestern Vermont, Franklin County occupies the northern Champlain Valley between Lake Champlain's eastern shore and the Cold Hollow Mountains. St. Albans is the county seat and commercial center; Swanton sits at the Missisquoi National Wildlife Refuge and the shores of Missisquoi Bay. At ${county.population.toLocaleString()} residents established in ${county.established}, the county's economy is anchored by dairy farming and has retained more of its agricultural character than the counties further south.`;
    blockB = `Dairy farm operations throughout Franklin County generate the kind of wildlife pressure that agricultural landscapes produce in concentrated form. Raccoons, striped skunks, and Norway rats target grain storage, silos, and feed areas routinely, and without active management the damage to farm infrastructure compounds season after season. The Missisquoi National Wildlife Refuge and the delta wetlands along Missisquoi Bay concentrate beavers and muskrats in densities that create persistent shoreline damage to adjacent farmland and residential properties. Bat colonies in older farmhouses are a steady summer call source across the county, and Eastern gray squirrels are a persistent attic and soffit nuisance throughout the residential corridors. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage includes St. Albans, Swanton, Enosburg Falls, Richford, and Fairfax, along with the dairy-farming communities throughout the county. Burlington is about 30 miles south and serves as the nearest major regional center.`;
    metaTitle = `Franklin County, VT Wildlife Removal | St. Albans & Canadian Border Region`;
    metaDescription = `Licensed wildlife removal in Franklin County, VT. Raccoons on dairy farms, beavers in the Missisquoi delta — serving St. Albans, Swanton, Enosburg Falls, and Richford.`;

  } else if (countyName === 'Grand Isle County') {
    blockA = `Strung across the northern section of Lake Champlain in a chain of islands connected by causeways and a ferry, Grand Isle County is Vermont's smallest county by area and its most geographically distinctive. South Hero, North Hero, Grand Isle, and Isle La Motte make up the main islands; Alburgh sits on a peninsula that connects to Quebec. At ${county.population.toLocaleString()} residents established in ${county.established}, the county is a mix of year-round farm families, lakeshore residential properties, and a substantial summer-visitor population.`;
    blockB = `Island geography shapes Grand Isle County's wildlife removal call profile in ways that set it apart from every other Vermont county. The water barrier limits most forest mammals common on the mainland, so calls concentrate around the species that thrive in agricultural and shoreline environments: raccoons, striped skunks, Canada geese, and bats. Lake Champlain shoreline farmland and seasonal vacation properties generate consistent raccoon and bat pressure, and Canada goose populations on docks, lawns, and waterfront areas cause regular property conflicts through the summer months. Muskrats are a persistent presence in the island wetland margins near Knight Point State Park and Sand Bar State Park, and house mice surge into year-round homes every fall. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors cover South Hero, North Hero, Grand Isle, Isle La Motte, and Alburgh. Burlington is about 25 miles south via the causeway — island access considerations and the county's small year-round population make local coverage especially important for timely response.`;
    metaTitle = `Lake Champlain Islands Wildlife Removal | Grand Isle County, VT`;
    metaDescription = `Wildlife removal in Grand Isle County, VT. Raccoons, bats, Canada geese, and muskrats on the Lake Champlain islands — serving South Hero, North Hero, Grand Isle, and Alburgh.`;

  } else if (countyName === 'Lamoille County') {
    blockA = `Stowe sits at the base of Mount Mansfield — Vermont's highest peak — and the ski communities of Lamoille County generate a wildlife conflict profile shaped by both resort tourism and the species mix of the northern Green Mountains. The county covers north-central Vermont including Morristown, Johnson, and Cambridge, with Hyde Park as the official county seat despite Stowe being the most widely known community. At ${county.population.toLocaleString()} residents established in ${county.established}, the year-round population significantly understates the management demand created by the large seasonal and tourism economy.`;
    blockB = `Bats and overwintering rodents are the dominant wildlife management issue in Lamoille County's vacation-home corridor, driven by the density of seasonal properties in and around Stowe and the long stretches each year that those structures sit unused and uninspected. Resort development concentrates raccoon contact points — dumpsters at rental properties, screened porches at vacation homes, and unsecured decks at short-term rentals all generate consistent calls from spring through November. House mice surge into ski-area homes every fall, and Eastern gray squirrels intrude into attics and soffits across the year-round housing stock. Fishers and porcupines cause occasional outbuilding and deck damage throughout the surrounding forested communities. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors cover Morristown, Stowe, Johnson, Cambridge, and Hyde Park, along with the ski-area and mountain communities throughout the county. Burlington is about 35 miles west of Stowe and is the nearest major urban center.`;
    metaTitle = `Stowe & Lamoille County Wildlife Removal — VT Ski Country`;
    metaDescription = `Licensed wildlife removal in Lamoille County, VT. Bats and rodents at Stowe vacation homes, raccoons, and fishers — serving Morristown, Stowe, Johnson, and Cambridge.`;

  } else if (countyName === 'Orange County') {
    blockA = `Rolling hill farms and Connecticut River valley communities define Orange County, one of Vermont's quieter and less-trafficked counties. Randolph is the largest town, positioned near the county's geographic center; Bradford and other river towns sit along the New Hampshire border. At ${county.population.toLocaleString()} residents established in ${county.established}, the county is largely rural without a dominant urban center or major ski resort — oriented instead around its own network of small agricultural towns and hill-farm communities that have changed relatively little in character over generations.`;
    blockB = `Agricultural outbuildings and older barns throughout Orange County's hill towns are a recurring site for bat colonies and raccoon families — structures that combine shelter with proximity to farm debris make predictably attractive habitat. Woodchucks burrow under sheds, barn foundations, and field-edge outbuildings across both the farmed valley and the forested uplands, undermining structures and creating ongoing exclusion work. Groton State Forest, straddling the county's northern border with Caledonia, supports fisher populations that move regularly into surrounding communities and cause occasional chicken-coop losses on rural homesteads. Eastern gray squirrels, striped skunks, and porcupines fill out the county's regular nuisance picture, and Eastern chipmunks cause foundation damage throughout the residential housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers Randolph, Bradford, Chelsea, Tunbridge, and Williamstown, along with the rural hill towns throughout the county. The Lebanon-Hanover area in New Hampshire is just across the Connecticut River from Bradford and serves as the nearest regional hub.`;
    metaTitle = `Wildlife & Pest Removal in Orange County, Vermont | Randolph & Bradford`;
    metaDescription = `Licensed wildlife removal in Orange County, VT. Bats in barns, woodchucks, raccoons, and fishers — serving Randolph, Bradford, Chelsea, and Tunbridge.`;

  } else if (countyName === 'Orleans County') {
    blockA = `Lake Memphremagog runs north across the Canadian border from Newport, Orleans County's seat and its largest city. The county occupies the northern tier of Vermont's Northeast Kingdom, sharing the region's rural character with Caledonia to the south and Essex to the east. At ${county.population.toLocaleString()} residents established in ${county.established}, it covers a mix of lake communities, dairy farms, and forested upland — with Willoughby State Forest and the steep cliffs of Lake Willoughby offering some of the most distinctive terrain in northern New England.`;
    blockB = `Lake Memphremagog and Lake Willoughby shoreline properties face heavy seasonal bat, raccoon, and beaver pressure — particularly in the lakeshore structures that sit unoccupied for extended periods during winter. Beaver dams flood farmland, driveways, and low-lying rural roads throughout the county, and ongoing dam management is a persistent service requirement across the Northeast Kingdom. Fishers and porcupines cause regular outbuilding and deck damage at rural homes, and bat colonies in older farmhouses are a recurring summer maternity-season call. Norway rat pressure is concentrated in Newport's downtown and waterfront commercial areas, and muskrats are persistent in the wetland margins of both lakes. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage includes Newport, Barton, Derby, Albany, and Glover, along with the lake-area and hill-town communities. St. Johnsbury is about 30 miles south and is the nearest population center with commercial services — local coverage matters in this region.`;
    metaTitle = `Orleans County Wildlife Removal | Lake Memphremagog & Northeast Kingdom VT`;
    metaDescription = `Licensed wildlife removal in Orleans County, VT. Beavers, bats, raccoons, and porcupines at Lake Memphremagog — serving Newport, Barton, Derby, and the Northeast Kingdom.`;

  } else if (countyName === 'Rutland County') {
    blockA = `Killington Peak — Vermont's second-highest summit and the largest ski resort in the eastern United States — rises in the eastern part of Rutland County, and the resort developments around it generate wildlife conflict patterns distinct from the rest of the county. Rutland city is the only incorporated city in the county and a small regional commercial center. At ${county.population.toLocaleString()} residents established in ${county.established}, the county spans from the New York border west through the central Green Mountains, including significant sections of Green Mountain National Forest and the Lake Bomoseen recreational corridor.`;
    blockB = `Rutland city and the former mill towns surrounding it produce wildlife calls more typical of a small industrial city than rural Vermont — persistent raccoon, striped skunk, and Norway rat pressure in older residential blocks, with rat activity concentrated in the commercial districts near downtown. West of the city, Lake Bomoseen and the recreational shoreline properties see seasonal bat intrusions in camp structures and overwintering rodents in buildings that get limited attention during cold months. Brandon, Pittsford, and the agricultural towns between the city and the mountains deal with farm-edge raccoons, woodchucks under outbuildings, and steady fisher pressure on chicken coops. The Killington resort corridor runs its own off-season cycle of bat colony issues and rodent intrusions in vacation homes that sit empty between seasons. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors serve Rutland city, Brandon, Castleton, Pittsford, Fair Haven, and Killington, along with the surrounding hill-town and ski-area communities. Albany, NY is about 65 miles southwest and Burlington about 70 miles north — Rutland sits without a nearby dominant metro anchor.`;
    metaTitle = `Killington & Rutland County, VT Wildlife Removal | Licensed Contractors`;
    metaDescription = `Wildlife removal in Rutland County, VT. Bats and rodents at Killington vacation homes, raccoons and skunks in Rutland city — serving Rutland, Brandon, Castleton, and Killington.`;

  } else if (countyName === 'Washington County') {
    blockA = `Montpelier, the smallest state capital in the United States, sits at the center of Washington County. Barre — the larger city directly southeast — was historically the granite quarrying capital of the country and still carries that industrial heritage. At ${county.population.toLocaleString()} residents established in ${county.established}, the county covers central Vermont's hill country west toward Camel's Hump and east toward the Worcester Range, with the Mad River Valley's ski communities of Waitsfield and Warren occupying its western agricultural and resort tier.`;
    blockB = `Bat colonies in the older building stock of Montpelier and Barre are a recurring summer management issue — pre-war residential neighborhoods, historic masonry structures, and granite-construction buildings provide ideal roost access through unscreened gaps and deteriorated pointing. The Mad River Valley vacation properties and ski-area developments at Sugarbush and Mad River Glen experience consistent bat and overwintering-rodent activity in the long off-season stretches when properties sit empty. Norway rats are a steady issue in the older commercial blocks of both small cities, and raccoons and striped skunks are common across the county's hill farms and smaller suburbs. Fishers cause occasional chicken-coop and outbuilding losses in the surrounding rural towns, and house mice surge into year-round homes every fall. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans Barre, Montpelier, Waterbury, Northfield, Berlin, and Waitsfield, along with the surrounding rural and ski-area communities. Burlington is about 40 miles northwest and serves as the nearest major urban center.`;
    metaTitle = `Montpelier & Washington County Wildlife Removal | Central Vermont`;
    metaDescription = `Wildlife removal in Washington County, VT. Bats in old Montpelier homes, raccoons, skunks, and fishers — serving Barre, Montpelier, Waterbury, and Waitsfield.`;

  } else if (countyName === 'Windham County') {
    blockA = `Brattleboro anchors the southeastern corner of Vermont where the Connecticut River makes its long southward run toward Massachusetts. Windham County extends north from Brattleboro through the farming communities of Putney and Townshend, west into the ski resort towns of Wilmington and the Mount Snow corridor, and through the wooded hills of Green Mountain National Forest's southern section. At ${county.population.toLocaleString()} residents established in ${county.established}, it's a county of contrasts: working-class Brattleboro is an hour's drive from the affluent ski-resort development around Mount Snow and Stratton.`;
    blockB = `Porcupines are a more visible and destructive nuisance in Windham County's interior hill towns than in most other Vermont counties — deck boards, outbuilding siding, and vehicle components near camps where they shelter are commonly targeted, generating calls that require both removal and exclusion. Brattleboro's dense pre-war neighborhood blocks along the Connecticut River produce heavy raccoon and striped skunk pressure year-round — an urban-edge wildlife problem that, for Vermont, is second in scale only to Burlington. Mount Snow and Stratton's resort corridor generates consistent bat intrusions and overwintering-rodent calls in uninspected seasonal structures from the late shoulder season into early winter. Fishers are well-established throughout the southern Green Mountains and cause occasional outbuilding and chicken-coop damage, and Norway rats are persistent in Brattleboro's older commercial buildings. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractors serve Brattleboro, Wilmington, Putney, Bellows Falls, and Townshend, along with the ski-area and mountain communities. Springfield, MA is about 60 miles south; Brattleboro functions as a small regional hub for the county's own call volume.`;
    metaTitle = `Windham County VT Wildlife Removal | Brattleboro & Mount Snow Area`;
    metaDescription = `Wildlife removal in Windham County, VT. Bats at Mount Snow vacation homes, urban raccoons in Brattleboro, fishers, and porcupines — serving Wilmington, Putney, and Bellows Falls.`;

  } else if (countyName === 'Windsor County') {
    blockA = `From Woodstock and Quechee in the county's north to Springfield and Windsor along the Connecticut River in the south, Windsor County covers a broad swath of east-central Vermont. Hartford — at the White River Junction convergence of interstate and rail — is technically the county's largest community. At ${county.population.toLocaleString()} residents established in ${county.established}, the county reaches from the Connecticut River valley west through Okemo Mountain and Killington's eastern slopes into the forested upland of Calvin Coolidge State Forest, spanning both river-valley agriculture and mountain resort development.`;
    blockB = `Woodstock and Quechee concentrate affluent second-home development in a landscape of mature forest and managed farmland — properties here have high bat exposure given the combination of tree canopy, seasonal occupancy patterns, and proximity to Calvin Coolidge State Forest and Mount Ascutney State Park. The Okemo ski community generates its own resort-area bat colony and overwintering-rodent cycle, similar to the Killington corridor to the northwest. Rural barns throughout Springfield, Weathersfield, and the river-valley agricultural towns host raccoon families and Eastern gray squirrel intrusions at rates typical of working-farm landscapes. Fishers and porcupines are well-established throughout the upland forest, and striped skunks are a steady year-round nuisance under decks and porches across the county's residential housing stock. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans Hartford, Springfield, Windsor, Woodstock, Ludlow, and Weathersfield, along with the ski-area and river-valley communities throughout the county. The Lebanon-Hanover area in New Hampshire is just across the Connecticut River from White River Junction and serves as a nearby regional reference point.`;
    metaTitle = `Local Wildlife Removal — Windsor County, VT | Woodstock & Quechee Area`;
    metaDescription = `Licensed wildlife removal in Windsor County, VT. Bats near Woodstock and Okemo, fishers, raccoons in farm barns — serving Hartford, Springfield, Woodstock, and Ludlow.`;
  }

  const blockD = `Wildlife intrusion in ${countyName} follows Vermont's three main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
  const blockE = `All commercial wildlife removal in Vermont is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds a valid Vermont trapping license — the credential Vermont requires for compensated nuisance trapping — and operates within Vermont Fish and Wildlife guidelines on species-specific handling.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
}

// ---- Rhode Island county content ----
function rhodeIslandContent(countyName, county, s) {
  let blockA, blockB, blockC, metaTitle, metaDescription;

  if (countyName === 'Providence County') {
    blockA = `Providence anchors Rhode Island's most populous county and the densest urban concentration in the smallest state. With ${county.population.toLocaleString()} residents established in ${county.established}, Providence County stretches north from the capital through the older mill cities of Pawtucket and Woonsocket and out into wooded suburbs and small river valleys. Boston is about 50 miles north, but Providence functions as its own regional metro center with the housing stock, urban density, and commercial corridors of a mid-sized New England city.`;
    blockB = `Norway rat pressure is the defining urban wildlife load in Providence County — populations are dense in the older three-decker neighborhoods of Providence, Pawtucket, and Woonsocket, and rat activity in commercial alleys and waterfront blocks generates a steady share of the county's call volume. Raccoons routinely raid attics, dumpsters, and screened porches across the urban core and the inner-ring suburbs of Cranston, North Providence, and East Providence. Bat colonies in older multifamily homes — particularly the wood-frame triple-deckers of the Federal Hill, West End, and South Providence neighborhoods — are a recurring summer maternity-season exclusion issue. Eastern gray squirrels intrude into attics and soffits across the entire residential housing stock, striped skunks and opossums shelter under porches and sheds throughout the suburban townships, and house mice surge into homes countywide every fall as cold weather sets in. ${cap(county.absent_or_rare)}.`;
    blockC = `Contractor coverage spans Providence and the surrounding mill cities of Pawtucket, Woonsocket, Cranston, and East Providence, along with the wooded suburban towns of Lincoln, Smithfield, and Glocester to the north and west. Boston is about 50 miles north and Hartford about 70 miles west, but Providence County calls are handled locally given the urban density and the specific demands of the older multi-family housing stock.`;
    metaTitle = `Wildlife Removal in Providence County, RI | Serving Providence, Pawtucket & Woonsocket`;
    metaDescription = `Licensed wildlife removal in Providence County, RI. Norway rats, raccoons, bats, and skunks in older urban neighborhoods — serving Providence, Pawtucket, Cranston, and Woonsocket. RI-permitted contractors.`;

  } else if (countyName === 'Kent County') {
    blockA = `Sitting between the Narragansett Bay shoreline and Rhode Island's wooded interior, Kent County combines the suburban density of Warwick and East Greenwich with the more rural character of Coventry and West Greenwich to the west. Established in ${county.established} with a current population of ${county.population.toLocaleString()}, the county runs west from Greenwich Bay through the bay-shore commuter towns and into the working forest and small-farm landscape of the Big River Management Area. Providence is about 10 miles north, putting Kent firmly in the Providence metro commuter belt.`;
    blockB = `Warwick and the Greenwich Bay shoreline communities generate the highest residential nuisance call volume in the county — raccoons routinely intrude into attics and screened porches across the suburban housing stock, striped skunks shelter under decks and sheds throughout the residential neighborhoods, and bat colonies in older homes from East Greenwich through Warwick are a recurring summer maternity-season call source. Moles damage manicured lawns across the bay-shore residential developments, generating steady spring-to-fall demand. The wooded interior of Coventry and West Greenwich shifts the wildlife profile toward fisher and porcupine activity — fishers cause occasional chicken-coop and outbuilding damage on the rural homesteads, and porcupines target deck boards and outbuilding components at camps near Big River Management Area. Opossums and Eastern gray squirrels round out the county's regular nuisance picture. ${cap(county.absent_or_rare)}.`;
    blockC = `Service spans the bay-shore communities of Warwick, East Greenwich, and West Warwick, the larger inland town of Coventry, and the rural townships of West Greenwich and the Big River area. Providence is about 10 miles north and is the nearest major metro hub, but local Kent County contractors are essential for the mix of suburban exclusion and rural outbuilding work.`;
    metaTitle = `Kent County RI Wildlife Removal — Warwick, Coventry & East Greenwich`;
    metaDescription = `Licensed wildlife removal in Kent County, RI. Raccoons, skunks, bats, moles, and fishers — serving Warwick, Coventry, West Warwick, and East Greenwich. RI-permitted contractors.`;

  } else if (countyName === 'Washington County') {
    blockA = `Stretching from the Atlantic coast and the Block Island Sound shoreline north through the salt ponds and inland into Rhode Island's largest blocks of working forest, Washington County is the most rural county in the smallest state. Established in ${county.established} with a population of ${county.population.toLocaleString()}, the county includes the coastal communities of South Kingstown, Narragansett, and Westerly, the salt-pond villages of Charlestown, and the inland forest townships of Hopkinton and Richmond. Providence is about 30 miles north, distant enough that the county functions largely as its own rural-coastal economy.`;
    blockB = `Coastal vacation homes near the salt ponds and around Burlingame State Park, Trustom Pond National Wildlife Refuge, and Ninigret National Wildlife Refuge generate heavy bat colony activity — older shoreline homes that sit empty for months at a time provide ideal roosting conditions, and summer maternity-season exclusion work is a major part of the local market. Fishers cause regular chicken-coop and outbuilding damage in the pine and oak forest of the inland townships, and beavers flood streams, culverts, and low-lying farmland across the rural waterways. Raccoons are persistent at second homes near the salt ponds and at coastal vacation properties, moles damage manicured lawns at coastal residential developments throughout South Kingstown, North Kingstown, and Westerly, and Eastern gray squirrels intrude into attics across the older shoreline housing stock. Muskrats are persistent along the salt-pond margins and inland wetland edges. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage runs from Westerly on the Connecticut border east through Charlestown, South Kingstown, and Narragansett along the coast, and inland to North Kingstown and the rural townships of Hopkinton, Richmond, and Exeter. Providence is about 30 miles north, but the rural-coastal character of the county and the prevalence of seasonal-occupancy properties means locally based contractors are essential for the off-season exclusion work that defines this market.`;
    metaTitle = `Washington County RI Wildlife Removal — South County Coast & Salt Ponds`;
    metaDescription = `Licensed wildlife removal in Washington County, RI. Bats in coastal homes, fishers, beavers, and moles — serving South Kingstown, Narragansett, Westerly, and Charlestown.`;

  } else if (countyName === 'Newport County') {
    blockA = `Built around Aquidneck Island and Conanicut Island in Narragansett Bay, Newport County is Rhode Island's only true island county — Newport itself sits at the south end of Aquidneck Island, with Middletown and Portsmouth running north and Jamestown across the West Passage on Conanicut Island. Tiverton and Little Compton occupy a separate small mainland section to the east. With ${county.population.toLocaleString()} residents established in ${county.established}, the county combines the historic-mansion district of Newport with suburban neighborhoods on Middletown and Portsmouth and undeveloped shoreline along the Cliff Walk and the protected Sachuest Point and Norman Bird Sanctuary areas.`;
    blockB = `Newport's historic mansions and the older Federal-era and Victorian housing stock throughout Aquidneck Island host some of the largest and longest-established bat colonies in Rhode Island — masonry gaps, deteriorated pointing, and unscreened soffits in pre-war structures provide ideal roost access, and summer maternity-season exclusion work is a defining part of the local market. Raccoons are persistent at waterfront properties throughout Newport, Middletown, and Portsmouth, and Norway rats are concentrated in the downtown Newport waterfront commercial blocks and at the active wharfside areas. Pigeon nuisance issues are widespread on Newport's historic building stock, requiring exclusion and deterrent work on architectural ledges and ornamental masonry. Canada goose populations cause persistent property conflicts on Aquidneck Island lawns and waterfront parks, striped skunks shelter under decks and historic-home foundations across the year-round residential housing, and Eastern gray squirrels intrude into attics across the older buildings. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage includes Newport, Middletown, and Portsmouth on Aquidneck Island, Jamestown on Conanicut Island, and the mainland communities of Tiverton and Little Compton. Providence is about 30 miles north, but Newport County's island geography and historic building stock require contractors with specific local experience — particularly for the mansion-district bat colony work and the dockside Norway rat control that define the seasonal call profile.`;
    metaTitle = `Newport County RI Wildlife Removal — Newport Mansions, Aquidneck Island & Jamestown`;
    metaDescription = `Licensed wildlife removal in Newport County, RI. Bat colonies in historic mansions, waterfront raccoons, downtown rats, and pigeons — serving Newport, Middletown, Portsmouth, and Jamestown.`;

  } else if (countyName === 'Bristol County') {
    blockA = `Bristol County is the smallest county in Rhode Island — itself the smallest state — covering a single small peninsula that runs south from East Providence between the Providence River and Mount Hope Bay. Just three towns make up the entire county: Bristol at the southern tip with its colonial-era harbor and historic main street, Warren midway up the peninsula along the Warren River, and Barrington at the north end with its bay-side suburban character. With ${county.population.toLocaleString()} residents established in ${county.established}, the county is fully developed and tightly connected to Providence — about 15 miles to the northwest.`;
    blockB = `Raccoons, striped skunks, and opossums are persistent residential nuisance species across the fully developed peninsula, with the highest call volume coming from the suburban Barrington bay-side and the residential neighborhoods of Warren and Bristol. Bat colonies in older homes throughout Bristol's colonial-era housing stock and along Warren's historic Main Street are a recurring summer maternity-season exclusion issue. Norway rats are concentrated in the Mount Hope Bay waterfront commercial blocks and in Bristol's downtown corridor near the harbor. Moles damage manicured lawns throughout the residential neighborhoods of Barrington, Warren, and Bristol — generating steady spring-to-fall service demand on the bay-side properties. Eastern gray squirrels intrude into attics and soffits across the older housing stock, and house mice surge into homes countywide every fall. ${cap(county.absent_or_rare)}.`;
    blockC = `Service covers all three Bristol County towns — Bristol, Warren, and Barrington — and the surrounding bay-side communities. Providence is about 15 miles to the northwest, but the small-county scale and the specific demands of the older Bristol and Warren housing stock mean local contractors are best suited for both routine residential exclusion and the historic-building bat work that defines this market.`;
    metaTitle = `Bristol County RI Wildlife Removal — Bristol, Warren & Barrington`;
    metaDescription = `Licensed wildlife removal in Bristol County, RI. Raccoons, skunks, bats in historic homes, Norway rats at the waterfront, and moles in residential lawns — serving Bristol, Warren, and Barrington.`;
  }

  const blockD = `Wildlife intrusion in ${countyName} follows Rhode Island's two main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
  const blockE = `All commercial wildlife removal in Rhode Island is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds a valid Rhode Island Nuisance Wildlife Control Specialist (NWCS) permit and operates within RI DEM Fish and Wildlife guidelines on species-specific handling; live-caught animals are released on site or humanely dispatched — Rhode Island does not allow relocation.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
}

// ---- Georgia county content ----
function georgiaContent(countyName, county, s) {
  const top4cities = county.largest_cities.slice(0, 4).join(', ');

  let blockA, blockB, blockC, metaTitle, metaDescription;
  // Optional override for the blockB section heading (county.ejs defaults to
  // "Wildlife Common to <county>"). Set when a county wants a search-intent
  // heading like "Common Wildlife in <county>".
  let blockBHeading = null;
  // Optional contractor-agnostic trust badges shown beneath the CTA. Leave null
  // to fall through to the template's generic default badge set.
  let trustBadges = null;
  // Per-county overrides for blockD (Seasonal Activity Patterns) and
  // blockE (Wildlife Regulations). Leave null to fall through to the
  // state-level template defaults. Counties with substantive local
  // ecology should set these to avoid thin/duplicate content sitewide.
  let blockD = null;
  let blockE = null;
  let extendedBody = null;
  let faqs = null;
  let neighboringCounties = null;
  let geo = null;
  let sameAs = null;
  let heroIntro = null;
  let heroImage = null;
  let lastUpdated = null;
  let contractor = null;
  let pricing = null;
  // Optional per-county hook used by the city template's meta description
  // template. When set to a short noun phrase ending in '.', it replaces the
  // generic species list with a county-specific distinctive angle. Only set
  // on counties with a genuine, defensible differentiator (e.g. Bibb/Macon's
  // antebellum-chimney bat work). Leave null for counties without one — they
  // get the generic species-list version.
  let metaHook = null;
  // Optional per-county og:title / twitter:title override (separate from metaTitle,
  // which drives the HTML-escaped <title>). county.ejs emits this raw so a literal
  // "&" renders as "&" in the social title. Leave null to fall back to metaTitle.
  let ogTitle = null;

  if (countyName === 'Cobb County') {
    blockA = `Cobb County sits in the northwestern Atlanta metro area immediately north of the Chattahoochee River, with downtown Atlanta about 20 miles southeast of the county seat in Marietta. With a population of ${county.population.toLocaleString()} — making it one of Georgia's largest counties — Cobb runs from the older inner-ring neighborhoods of Smyrna, Marietta, and Vinings out through the dense suburban corridors of East Cobb, Kennesaw, and Acworth, with the Kennesaw Mountain National Battlefield Park anchoring the county's center and the Chattahoochee River corridor forming the southern boundary. Established in ${county.established}, the county combines Civil War-era historic districts, post-war ranch suburbs, and late-20th-century subdivisions under heavy oak-hickory canopy.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across the wooded subdivisions countywide where mature trees touch rooflines, and Virginia opossums shelter under decks and porches across the older inner-ring housing stock. Snake calls — primarily rat snakes and the occasional copperhead — concentrate around the wooded properties along the Chattahoochee corridor and the Kennesaw Mountain ridgeline, particularly in spring and fall. Striped skunks are persistent under sheds and crawl spaces in the suburban-edge subdivisions, and dead-animal calls run year-round given Cobb's near-continuous wildlife activity. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Cobb County including ${top4cities}, plus Powder Springs, Vinings, Mableton, Austell, and Clarkdale, and the unincorporated subdivisions across East and West Cobb. The county's mix of historic Marietta neighborhoods, dense suburban housing stock, and wooded subdivisions along the Chattahoochee and Kennesaw Mountain — combined with the year-round wildlife activity that defines the Atlanta metro — means contractors here handle a continuous mix of attic exclusion, armadillo lawn damage, and emergency snake and bat calls.`;
    metaTitle = `Cobb County Wildlife Removal — Marietta, Smyrna, Kennesaw GA`;
    metaDescription = `Licensed wildlife removal in Cobb County, GA — Marietta, Smyrna, Kennesaw, Acworth & Powder Springs. Raccoons, bats, snakes, coyotes — call for same-day.`;

    geo = { lat: 33.94, lon: -84.58 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Cobb_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Fulton County',   slug: 'fulton-county',   anchor: 'Wildlife removal in Fulton County',   blurb: 'south and east border' },
      { name: 'Cherokee County', slug: 'cherokee-county', anchor: 'Cherokee County animal services',     blurb: 'directly to the north' },
      { name: 'Paulding County', slug: 'paulding-county', anchor: 'Paulding County wildlife services',   blurb: 'to the west' },
      { name: 'Bartow County',   slug: 'bartow-county',   anchor: 'Bartow County wildlife removal',      blurb: 'to the northwest, sharing Lake Allatoona' },
      { name: 'Douglas County',  slug: 'douglas-county',  anchor: 'Animal removal in Douglas County',    blurb: 'to the southwest, across Sweetwater Creek' },
    ];

    extendedBody = `
      <h2>Cobb County's Geography Shapes Its Wildlife Activity</h2>
      <p>Cobb County sits in the rolling Piedmont uplands of north Georgia, hemmed in by the <strong>Chattahoochee River</strong> along its southern and eastern borders and crowned by <strong>Lake Allatoona</strong> on the north. Between those two waters runs a string of monadnocks — <strong>Kennesaw Mountain</strong> (1,808 feet), <strong>Pine Mountain</strong>, <strong>Lost Mountain</strong>, and <strong>Brushy Mountain</strong> — small isolated peaks that interrupt an otherwise gently rolling landscape and concentrate the kind of mature mast-producing oak-hickory forest that supports dense local wildlife populations.</p>
      <p>Within or directly bordering the county sit several major public conservation lands: <strong>Kennesaw Mountain National Battlefield Park</strong>, multiple riverside units of the <strong>Chattahoochee River National Recreation Area</strong> (Cochran Shoals, Sope Creek, East and West Palisades, Powers Island, Paces Mill), <strong>Red Top Mountain State Park</strong> on the Lake Allatoona shore, and <strong>Sweetwater Creek State Park</strong> just across the southwestern county line. The result is a metro Atlanta county where protected habitat sits directly against subdivisions, golf courses, and corporate office parks — and that interface is what drives Cobb's residential wildlife removal call volume.</p>

      <h3>Waterways That Move Wildlife Through the County</h3>
      <p>The Chattahoochee corridor is the dominant ecological feature, but Cobb is also drained by <strong>Sweetwater Creek</strong>, <strong>Nickajack Creek</strong>, <strong>Sope Creek</strong>, <strong>Allatoona Creek</strong>, <strong>Noses Creek</strong>, and <strong>Rottenwood Creek</strong> — every one of which functions as a wildlife travel corridor. Beavers move through these tributaries and routinely flood storm-detention ponds and low-lying yards in the West Cobb subdivisions along Allatoona and Noses Creek. River otters use the Chattahoochee corridor and the lower reaches of Sope and Sweetwater. Around <strong>Lake Allatoona</strong> and the smaller <strong>Lake Acworth</strong> at the county's northern edge, bald eagles have established active nesting pairs — Allatoona is one of the more reliable bald eagle viewing spots in the metro.</p>

      <h2>Wildlife Species Present in Cobb County</h2>
      <p>Cobb residents most frequently call about animals that have moved from these natural corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>White-tailed deer</strong> — densities are particularly high in and around the Kennesaw Mountain area</li>
        <li><strong>Coyotes</strong> — significant established presence in East Cobb, Smyrna, and Vinings</li>
        <li><strong>Red and gray fox</strong>, <strong>eastern cottontail rabbits</strong>, <strong>raccoons</strong>, <strong>Virginia opossums</strong>, <strong>eastern gray squirrels</strong>, <strong>fox squirrels</strong></li>
        <li><strong>Beavers and river otters</strong> in the Chattahoochee tributaries</li>
        <li><strong>Eastern wild turkey</strong> on Kennesaw Mountain</li>
        <li><strong>Bald eagles</strong> nesting at Lake Allatoona; <strong>red-tailed hawks</strong>, <strong>broad-winged hawks</strong> (conspicuous in fall migration over the Kennesaw ridge)</li>
        <li><strong>Barred owls</strong>, <strong>great horned owls</strong>, <strong>pileated woodpeckers</strong></li>
        <li><strong>Eastern box turtles</strong> and <strong>snapping turtles</strong></li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> (frequently mistaken for venomous) and the <strong>northern copperhead</strong>, with <strong>brown watersnakes</strong> along river and creek corridors. <strong>Timber rattlesnakes</strong> occur but are essentially restricted to the rugged ridgeline habitat around Kennesaw Mountain — encounters at residential properties are uncommon.</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Cobb Job Mix</h2>
      <p>Several patterns in Cobb's call volume are distinctive enough to call out:</p>

      <h3>Urban coyote management in East Cobb and Smyrna</h3>
      <p>Coyote sightings now occur in nearly every subdivision east of I-75. Most calls are driven by missing cats, daytime sightings near schools, or den activity in stormwater easements. Coyotes are using the small woodlots, golf courses, and creek corridors that run between subdivisions as travel routes and den sites. Removal is rarely lethal — most resolutions involve hazing, exclusion of food sources, and den-site disturbance.</p>

      <h3>Bats in older Marietta-area homes</h3>
      <p>The pre-1970s housing stock in the <strong>Marietta Square historic district</strong> and the inner Smyrna neighborhoods is the classic substrate for big brown bat maternity colonies — louvered gable vents, original wood-shake roofing, and decades of unmaintained soffits. Georgia DNR restricts active exclusion during the maternity period (roughly May through July) to protect non-volant pups, so most exclusion work is scheduled August through April.</p>

      <h3>Beaver flooding in West Cobb subdivisions</h3>
      <p>Subdivisions along Allatoona Creek, Noses Creek, and the smaller tributaries west of US-41 see recurring beaver-related flooding of yards, walking paths, and culverts. Most resolutions are some combination of trapping and the installation of dam-leveler devices to manage water levels rather than full beaver removal.</p>

      <h3>Deer-vehicle collisions</h3>
      <p>Cobb has consistently ranked among the higher Georgia counties for deer-vehicle collisions, with hotspots along Old Highway 41, Sandy Plains Road, Burnt Hickory Road, and the corridors bordering Kennesaw Mountain Park.</p>

      <h3>Canada goose overpopulation at corporate ponds and Lake Allatoona</h3>
      <p>Resident (non-migratory) Canada geese on corporate retention ponds along the I-75 corridor, Cumberland-area office parks, and the Lake Allatoona shoreline produce enough fecal volume to be a real water-quality and slip-and-fall liability. Most management is non-lethal — egg addling, habitat modification, dog-based hazing — though USDA permits for population reduction are issued in some cases.</p>

      <h2>Federally Protected Species in the Cobb Watersheds</h2>
      <p>Two federally listed fish — the <strong>Cherokee darter</strong> (federally threatened) and the <strong>Etowah darter</strong> (federally endangered) — occur in the Etowah and Allatoona Creek systems draining the northern part of the county. They have no direct relevance to residential wildlife removal, but any work in those creek corridors is subject to federal habitat protections, and licensed contractors operating there should be aware of the listing. The <strong>bald eagle</strong> remains protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act; Lake Allatoona's nesting pairs are surveyed annually by Georgia DNR.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Cobb County Animal Services</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from <strong>Georgia DNR Wildlife Resources Division Region 1</strong> (Armuchee office), which issues the Trapping License and Nuisance Wildlife Control Permit required of commercial operators. Federal protections apply to bats during maternity periods, all migratory birds (Canada geese, owls, hawks, woodpeckers), and the federally listed fish species above. Every contractor in this directory operating in Cobb County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Cobb County, Georgia?',
        a: 'In residential calls across Cobb County, eastern gray squirrels, raccoons, Virginia opossums, big brown bats, and armadillos make up the bulk of attic and yard intrusions. Snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate along the Chattahoochee corridor and around Kennesaw Mountain. Coyotes are now firmly established across East Cobb, Smyrna, and Vinings. Beavers and Canada geese drive most of the water-related complaints in West Cobb subdivisions and around corporate retention ponds. Larger species — white-tailed deer, the occasional black bear that wanders through Kennesaw Mountain, and alligators in the Chattahoochee — fall under direct Georgia DNR Wildlife Resources Division management rather than the private removal industry.'
      },
      {
        q: 'Are coyotes a problem in East Cobb and Smyrna?',
        a: 'Coyote sightings are routine in East Cobb and Smyrna, with most subdivisions east of I-75 reporting at least seasonal activity. Coyotes use the small woodlots, golf courses, and creek corridors that run between subdivisions as travel routes and den sites. The most common reasons residents call are missing cats, daytime sightings near schools, and den activity in stormwater easements. Resolutions are rarely lethal — they typically involve some combination of hazing, removing food sources (pet food left out, accessible trash, fallen fruit), and disrupting den sites. A licensed contractor can also work the food-source side of the problem at neighboring properties when the issue is community-wide.'
      },
      {
        q: 'What should I do about bats in my Marietta attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Georgia carry rabies risk, are protected by federal law during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. Cobb\'s pre-1970s housing stock — the Marietta Square historic district, inner Smyrna, and older sections of Vinings — is the classic substrate for big brown bat maternity colonies forming in louvered gable vents and original wood-shake roofing. Georgia DNR restricts active exclusion during the maternity period (roughly May through July). A licensed contractor will typically schedule work for August through April, install one-way exit devices, and seal the structure once the colony is confirmed to have left.'
      },
      {
        q: 'Is wildlife removal regulated in Cobb County?',
        a: 'Yes. Wildlife removal in Cobb County operates under three layers of regulation. State-level oversight comes from the Georgia Department of Natural Resources, Wildlife Resources Division (Region 1, Armuchee office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers), and federally listed species in the local watersheds. Cobb County Animal Services handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in Cobb County?',
        a: 'Pricing varies significantly with the species, the extent of the intrusion, and how much exclusion work is needed to keep the animal out. A single squirrel or raccoon removal on a clean attic might run a few hundred dollars; a full bat colony exclusion with attic remediation, sanitization, and sealed entry points can run several thousand. Beaver and coyote work is priced by trap-set count and visit frequency. The most accurate way to get a number is a free phone consult with a Cobb-based contractor — most quote at no cost over the phone once they understand the species and the property.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Georgia?',
        a: 'For most species in the Cobb County area, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular must be scheduled outside the maternity period (May through July) to avoid trapping non-volant pups inside. Squirrel and raccoon exclusion is best handled outside their main denning seasons (February through April for both species in north Georgia), though urgent intrusions can be addressed any time of year using one-way doors that allow animals to exit but not return. Snake calls and emergency removals run year-round. Cobb\'s mild winters keep wildlife active twelve months a year.'
      },
      {
        q: 'Are there protected species in Cobb County I should be aware of?',
        a: 'Two federally listed fish — the Cherokee darter (threatened) and the Etowah darter (endangered) — occur in the Etowah and Allatoona Creek systems draining the northern part of the county. Bald eagles nest on Lake Allatoona and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. Bats are protected by both state and federal regulations during their maternity period. Canada geese require federal Migratory Bird Treaty Act permits for any active take, even though they are often regarded as a nuisance. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting before work begins.'
      },
      {
        q: 'What\'s the difference between county animal control and a wildlife removal contractor?',
        a: 'Cobb County Animal Services responds to domestic-animal calls — stray and aggressive dogs, cat colonies, bite reports, animal cruelty — and handles licensing, vaccination compliance, and shelter operations. They do not respond to most nuisance wildlife situations. Raccoons in attics, bats in walls, snakes in yards, squirrels in chimneys, coyote sightings, beaver flooding, and similar calls are referred to private licensed wildlife removal contractors. The reason is that wild-animal handling requires specialized state DNR licensing, exclusion work falls outside animal control\'s mandate, and the work is typically property-specific (sealing buildings, installing one-way doors, repairing damage) rather than animal-pickup-and-relocate.'
      }
    ];

  } else if (countyName === 'Fulton County') {
    blockA = `Fulton County is the most populous county in Georgia at ${county.population.toLocaleString()} residents and the geographic and economic center of metro Atlanta. The county runs from the Chattahoochee River along its western boundary through the city of Atlanta — including Buckhead, Midtown, Downtown, the West End, and Cabbagetown's Fulton-side blocks — and continues north through Sandy Springs, Roswell, Alpharetta, Johns Creek, and Milton, then south through East Point, College Park, and the recently incorporated South Fulton. Established in ${county.established}, Fulton combines Atlanta's pre-1940 historic intown housing, mid-century suburban Sandy Springs and Roswell, the Roswell historic mill village, and the 1990s-2010s tech-corridor subdivisions of north Fulton — the widest residential housing-era range in metro Atlanta.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Fulton's mature canopy, with twin breeding-cycle peaks in February-March and August-September driving twin call peaks. Southern flying squirrels appear with notable frequency in older Atlanta intown housing — Buckhead older estate areas, the West End historic district, Cabbagetown row housing, and the Atlanta BeltLine corridor. Virginia opossums shelter under decks and porches across the older Atlanta intown housing stock and the East Point mid-century neighborhoods. Coyotes are firmly established across Atlanta intown and increasingly common in north Fulton subdivisions. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Fulton County including ${top4cities}, plus Milton, East Point, College Park, South Fulton, Union City, Fairburn, Hapeville, Palmetto, and Chattahoochee Hills. The county's mix of dense Atlanta urban core, pre-1940 historic intown neighborhoods, mid-century suburban Sandy Springs and Roswell, the Roswell historic mill village, and the 1990s-2010s north-Fulton tech-corridor subdivisions — combined with the Chattahoochee River corridor source population and the Atlanta BeltLine ecology — means contractors here handle the widest mix of urban Norway-rat work, intown bat-colony exclusion, suburban roof-rat exclusion, and continuous raccoon-and-squirrel residential pressure.`;
    metaTitle = `Fulton County Wildlife Removal — Atlanta, Sandy Springs, Roswell GA`;
    metaDescription = `Licensed wildlife removal in Fulton County, GA — Atlanta, Sandy Springs, Roswell, Alpharetta, Johns Creek, Milton & East Point. Same-day humane service.`;

    geo = { lat: 33.8044, lon: -84.4699 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Fulton_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Cobb County',     slug: 'cobb-county',     anchor: 'Cobb County wildlife removal',        blurb: 'directly to the northwest' },
      { name: 'DeKalb County',   slug: 'dekalb-county',   anchor: 'DeKalb County wildlife services',     blurb: 'directly to the east, sharing Atlanta\'s eastern half' },
      { name: 'Cherokee County', slug: 'cherokee-county', anchor: 'Cherokee County animal removal',      blurb: 'to the north' },
      { name: 'Forsyth County',  slug: 'forsyth-county',  anchor: 'Forsyth County wildlife removal',     blurb: 'to the northeast' },
      { name: 'Clayton County',  slug: 'clayton-county',  anchor: 'Wildlife removal in Clayton County',  blurb: 'to the south' },
      { name: 'Douglas County',  slug: 'douglas-county',  anchor: 'Douglas County wildlife removal',     blurb: 'to the southwest, across the Chattahoochee River' },
    ];

    extendedBody = `
      <h2>Fulton County's Geography Shapes Atlanta-Metro Wildlife Activity</h2>
      <p>Fulton County is unique within metro Atlanta because of how its housing-and-habitat range stretches from one of the densest urban cores in the southeast through suburban canopy to large-lot estate properties — all within a single county. The <strong>Chattahoochee River</strong> forms the western boundary, with multiple <strong>Chattahoochee River National Recreation Area</strong> units (Cochran Shoals, Powers Island, Vickery Creek, Jones Bridge, Island Ford) sustaining a continuous riverside source population. The <strong>Atlanta BeltLine</strong> — a 22-mile loop converted from former rail right-of-way — runs through the county's intown core and now functions as both a wildlife travel corridor and a major Norway-rat habitat. <strong>Big Creek</strong> and the <strong>Big Creek Greenway</strong> cut through Roswell and Alpharetta; <strong>Vickery Creek</strong> runs through the Roswell historic mill village; and <strong>Foe Killer Creek</strong>, <strong>Marsh Creek</strong>, and <strong>Tanyard Creek</strong> form a network of intown tributaries.</p>
      <p>The result is a county where Atlanta's urban food density, the BeltLine's restaurant-and-dumpster ecology, the Chattahoochee corridor's source population, and the canopy of north-Fulton's 1990s-2010s subdivisions all combine to produce continuous year-round residential wildlife call volume. Fulton has the highest absolute residential wildlife call count in Georgia.</p>

      <h3>Atlanta Intown Housing as Wildlife Habitat</h3>
      <p>Atlanta's pre-1940 intown housing — Buckhead older estate areas, the West End historic district, Cabbagetown's Fulton-side row housing, Old Fourth Ward, the streets around the State Capitol — is the metro's most concentrated multi-decade big-brown-bat maternity habitat. Original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, original wood soffits with corner separation, and pre-modern gable louvers without screen backing all support continuous colony occupation spanning 30-60+ years. Pre-1940 Atlanta wiring runs (knob-and-tube remnants, early Romex, undersized neutrals) are particularly vulnerable to chew damage, making chewed-Romex fire risk a more urgent concern in Atlanta intown housing than in suburban Fulton.</p>

      <h2>Wildlife Species Present in Fulton County</h2>
      <p>Fulton residents most frequently call about animals that have moved from the Chattahoochee corridor, the BeltLine, the Atlanta urban core, or the north-Fulton wooded subdivisions into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Norway rats</strong> — highest urban density in the metro, concentrated along the BeltLine, Buckhead Village, Midtown, Old Fourth Ward (Ponce City Market, Krog Street Market), Centennial Olympic Park downtown, and the West End commercial blocks</li>
        <li><strong>Roof rats</strong> — dominant species in suburban Sandy Springs, Roswell, Alpharetta, Johns Creek, and Milton; entered the metro via I-75 / GA-400 corridors during the 2000s-2010s</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1940 Atlanta intown chimneys</li>
        <li><strong>Evening bats</strong> in older Atlanta intown housing</li>
        <li><strong>Tricolored bats</strong> (federally proposed for listing under the Endangered Species Act) along the Chattahoochee corridor</li>
        <li><strong>Eastern gray squirrels</strong> across the entire county; <strong>Southern flying squirrels</strong> in older intown housing and along the Chattahoochee</li>
        <li><strong>Raccoons</strong> — heaviest densities along the Chattahoochee corridor; 15-25+ lb adults common in shoreline-adjacent properties</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>red and gray fox</strong></li>
        <li><strong>Urban coyotes</strong> — firmly established across Atlanta intown (Buckhead, West End, Old Fourth Ward) and increasingly common in north Fulton</li>
        <li><strong>White-tailed deer</strong> — high densities in Milton's large-lot estate properties and along the Chattahoochee corridor</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> and the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Chattahoochee and BeltLine creek tributaries</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Fulton Job Mix</h2>
      <p>Several patterns in Fulton's call volume are distinctive enough to call out:</p>

      <h3>Atlanta BeltLine Norway rat pressure</h3>
      <p>The Atlanta BeltLine corridor has become one of the most active Norway rat habitats in the metro. Properties within a quarter-mile of the corridor see consistent year-round pressure from the dumpster ecology at commercial nodes (Ponce City Market, Krog Street Market) and the continuous travel route the corridor provides between adjacent neighborhoods. BeltLine-adjacent residential properties often need expanded-perimeter exclusion plans rather than standard single-property treatment.</p>

      <h3>Pre-1940 Atlanta intown bat colonies</h3>
      <p>Buckhead older estate areas, West End historic district, Cabbagetown row housing, and the Capitol-area streets all support continuously-occupied big-brown-bat maternity colonies spanning 30-60+ years. Daughters return to natal roosts to whelp, so colony memory is multigenerational. Long-established colonies produce inches of accumulated guano, and decontamination is the dominant scope item on Atlanta intown bat jobs. Tricolored-bat encounters along the Chattahoochee corridor carry federal-status concerns.</p>

      <h3>Roof rat establishment in north Fulton subdivisions</h3>
      <p>Sandy Springs, Roswell, Alpharetta, Johns Creek, and Milton all see consistent roof-rat pressure from the suburban canopy and overhead utility infrastructure. Same-era 1990s-2010s subdivision construction means failure modes (gable-vent screens, attic-fan housings, builder-grade chase caps) appear simultaneously across blocks. Neighbor-to-neighbor reinfestation via overhead utility runs is the rule.</p>

      <h3>Multi-structure exclusion in Milton estate properties</h3>
      <p>Milton's large-lot equestrian-and-estate residential pattern (3-10+ acres typical) means most properties have multiple structures: main house, barn, detached garage, equestrian outbuildings. Each is a separate possible wildlife access route. Effective Milton exclusion plans inspect every structure and schedule simultaneous treatment.</p>

      <h3>Atlanta urban coyote management</h3>
      <p>Coyote sightings are now routine across Atlanta intown — Buckhead, West End, Old Fourth Ward, Cabbagetown, the Atlanta BeltLine corridor — and increasingly common in north Fulton subdivisions. Most calls are driven by missing cats, daytime sightings near schools, or den activity in stormwater easements. Resolutions typically combine hazing, food-source removal, and den-site disturbance.</p>

      <h2>Federally Protected Species in Fulton's Watersheds</h2>
      <p>The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing under the Endangered Species Act and appears with notable regularity along the Chattahoochee corridor; any encounter requires careful protocol. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act; they appear along the Chattahoochee corridor occasionally. <strong>Migratory birds</strong> including Canada geese, hawks, owls, and woodpeckers are protected under the Migratory Bird Treaty Act and require federal permits for any active take.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Fulton County rabies-vector exposure runs through the <strong>Fulton County Board of Health</strong>; <strong>LifeLine Animal Project / Atlanta Animal Services</strong> handles domestic-animal complaints in the city of Atlanta but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division</strong> licensing — Region 2 (Gainesville office) handles north Fulton; Region 4 handles south Fulton. Federal protections apply to bats during maternity periods (May-August exclusion restrictions), all migratory birds, and the federally proposed tricolored bat. Every contractor in this directory operating in Fulton County holds the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Fulton County, Georgia?',
        a: 'Fulton has the metro\'s most diverse residential wildlife profile. Norway rats are the dominant species in Atlanta intown commercial corridors and along the BeltLine. Roof rats dominate north-Fulton suburban subdivisions (Sandy Springs, Roswell, Alpharetta, Johns Creek, Milton). Big brown bat colonies are long-established in pre-1940 Atlanta intown chimneys (30-60+ years old). Eastern gray squirrels are constant across the county, with flying squirrels notable in older intown housing. Raccoons are heaviest along the Chattahoochee corridor. Urban coyotes are firmly established in Atlanta intown. Tricolored bats (federally proposed for listing) appear along the Chattahoochee corridor.'
      },
      {
        q: 'Is the Atlanta BeltLine making Norway rat problems worse for nearby residents?',
        a: 'Yes, demonstrably for properties within about a quarter-mile of the corridor. The BeltLine\'s dumpster ecology at commercial nodes (Ponce City Market, Krog Street Market) plus the continuous travel route the corridor provides between neighborhoods has driven measurable Norway-rat-pressure increases in adjacent residential blocks since the BeltLine opened. Properties along the corridor often need expanded-perimeter exclusion plans rather than standard single-property treatment.'
      },
      {
        q: 'How old are the bat colonies in Atlanta historic homes?',
        a: 'Atlanta intown pre-1940 chimney colonies are routinely 30-60+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. The first noticeable sign is typically guano accumulation on siding below an entry point or a single bat appearing in living space — and by that point, the colony has been there for decades. Buckhead, West End, Cabbagetown, and the Capitol-area streets all support continuously-occupied multi-decade colonies.'
      },
      {
        q: 'Why do roof rats keep returning to my north Fulton home?',
        a: 'North Fulton\'s continuous mature canopy plus overhead utility infrastructure means roof rats from neighboring properties travel along overhead utility runs without ground contact and replace any rats killed in DIY trapping within weeks. Same-era 1990s-2010s subdivision construction means failure modes (gable-vent screens, attic-fan housings, builder-grade chimney chase caps) appear simultaneously across blocks. Durable resolution requires structural exclusion combined with trapping — and sometimes coordinated treatment with adjacent properties for connected-canopy neighborhoods.'
      },
      {
        q: 'Are coyotes a problem in Atlanta intown?',
        a: 'Yes — coyote sightings are now routine across Atlanta intown. Buckhead, West End, Old Fourth Ward, Cabbagetown, and the Atlanta BeltLine corridor all report regular activity. Coyotes use the small woodlots, the BeltLine\'s green corridor, and the creek tributaries that run between intown neighborhoods as travel routes and den sites. The most common reasons residents call are missing cats, daytime sightings near schools, and den activity in stormwater easements. Resolutions typically combine hazing, removing food sources, and disrupting den sites.'
      },
      {
        q: 'What are the legal restrictions on bat removal in Fulton County?',
        a: 'Georgia DNR Wildlife Resources Division recommends avoiding bat exclusion during the maternity season — roughly May through August — when non-flying pups are present and would be sealed inside the structure if exclusion went forward. This is a DNR recommendation rather than a flat statutory ban; a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window when a situation requires it, timed to avoid trapping pups. All bat exclusion in Georgia uses one-way exit devices rather than trapping, which is not a permitted method for bats. Tricolored bat encounters along the Chattahoochee corridor carry additional federal-status concerns. Atlanta intown contractors hold the required Georgia DNR licensing and schedule permanent exclusion outside the maternity window wherever possible.'
      },
      {
        q: 'How much does wildlife removal cost in Fulton County?',
        a: 'Pricing varies by species, the extent of intrusion, and exclusion scope. Atlanta intown pre-1940 historic-district raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Atlanta bat colonies run $2,500-$6,000+ once full guano remediation is included. North-Fulton suburban roof-rat jobs typically run $400-$1,000+. Multi-structure Milton estate jobs run higher because each outbuilding represents a separate exclusion target. The variable is exclusion scope and remediation, not trapping itself. A Fulton-licensed contractor will quote the property-specific cost during inspection.'
      },
      {
        q: 'Are there protected species in Fulton County I should be aware of?',
        a: 'The tricolored bat (Perimyotis subflavus) is federally proposed for listing under the Endangered Species Act and appears along the Chattahoochee corridor with some regularity. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by Georgia DNR regulations during maternity season (May-August). Migratory birds (Canada geese, owls, hawks, woodpeckers) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];

  } else if (countyName === 'Cherokee County') {
    blockA = `Cherokee County sits in the northern metropolitan Atlanta exurban arc, in the rolling Piedmont uplands where the landscape transitions toward the Blue Ridge foothills. With a population of ${county.population.toLocaleString()} residents and rapidly growing, Cherokee runs from the Lake Allatoona shoreline along its southwestern boundary up through the explosive Woodstock and Holly Springs subdivision growth corridor and into the older small-town historic districts of Canton, Ball Ground, and Waleska. Established in ${county.established}, the county combines pre-1900 mill housing in the Canton historic district, 1840s-era small-town housing in Ball Ground, the Reinhardt University-anchored Waleska area, and the massive 1990s-2010s subdivision boom that transformed Woodstock from a small town into one of metro Atlanta's fastest-growing exurban centers.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Cherokee's mature canopy, with twin breeding-cycle peaks driving twin call peaks. Southern flying squirrels appear with notable frequency in older Canton mill housing and along Sharp Mountain's wooded ridges. Virginia opossums shelter under decks and porches across the older Canton and Ball Ground inner-town housing. Striped skunks are persistent under sheds and crawl spaces in the wooded subdivisions, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the wooded properties along the Etowah River corridor and the Sharp Mountain ridgeline. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Cherokee County including ${top4cities}, plus Mountain Park, Nelson, and the unincorporated subdivisions throughout the county and along the Hwy 92, Hwy 20, and Hwy 5 corridors. The county's mix of historic Canton mill-housing, the 1840s-era Ball Ground downtown, the Reinhardt University-anchored Waleska area, and the rapidly-grown Woodstock and Holly Springs subdivisions — combined with the Lake Allatoona and Etowah River source populations — means contractors here handle a continuous mix of historic-district multi-entry-point exclusion, suburban roof-rat work, and continuous raccoon-and-squirrel residential pressure.`;
    metaTitle = `Cherokee County Wildlife Removal — Canton, Woodstock, Holly Springs GA`;
    metaDescription = `Licensed wildlife removal in Cherokee County, GA — Canton, Woodstock, Holly Springs, Ball Ground & Waleska. Same-day humane service. Call now.`;

    geo = { lat: 34.2502, lon: -84.4742 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Cherokee_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Cobb County',     slug: 'cobb-county',     anchor: 'Cobb County wildlife removal',        blurb: 'directly to the south' },
      { name: 'Bartow County',   slug: 'bartow-county',   anchor: 'Bartow County wildlife services',     blurb: 'to the west, sharing Lake Allatoona' },
      { name: 'Forsyth County',  slug: 'forsyth-county',  anchor: 'Forsyth County animal removal',       blurb: 'to the east' },
      { name: 'Pickens County',  slug: 'pickens-county',  anchor: 'Pickens County wildlife removal',     blurb: 'to the north' },
      { name: 'Fulton County',   slug: 'fulton-county',   anchor: 'Wildlife removal in Fulton County',   blurb: 'to the south, near Roswell' },
    ];

    extendedBody = `
      <h2>Cherokee County's Geography Shapes Wildlife Activity</h2>
      <p>Cherokee sits at the transition between metro Atlanta's outer suburbs and the Blue Ridge foothills, with the <strong>Etowah River</strong> cutting east-to-west across the southern half of the county and <strong>Lake Allatoona</strong>'s shoreline forest along the southwestern boundary (shared with Bartow and Cobb). The Etowah corridor supports federally listed darter populations — the <strong>Cherokee darter</strong> (federally threatened) and the <strong>Etowah darter</strong> (federally endangered) — and a continuous year-round raccoon source population. Tributary creeks (<strong>Long Swamp Creek</strong>, <strong>Hightower Creek</strong>, <strong>Woodstock Creek</strong>, <strong>Allatoona Creek</strong>) reinforce wildlife travel habitat throughout the county.</p>
      <p>The eastern third of the county runs up against <strong>Sharp Mountain</strong> and the smaller monadnocks scattered across the Pickens County boundary, while <strong>Blackjack Mountain</strong> anchors the southern boundary. Cherokee's residential subdivisions fill the lower elevations between these features, and the canopy has grown over the past two decades to connect almost every residential street to broader forest habitat. Reinhardt University's 600-acre Waleska campus carries continuous mature canopy that hosts year-round wildlife populations.</p>

      <h2>Wildlife Species Present in Cherokee County</h2>
      <p>Cherokee residents most frequently call about animals that have moved from these natural corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along the Etowah corridor and Lake Allatoona shoreline; female raccoons whelp in Canton historic-district masonry chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the county's mature canopy, with twin breeding-cycle peaks (February-March, August-September)</li>
        <li><strong>Southern flying squirrels</strong> — notable in older Canton mill housing and along Sharp Mountain's wooded ridges; nocturnal and often mistaken for rats</li>
        <li><strong>Roof rats</strong> — dominant species in suburban Woodstock, Holly Springs, and the Hwy 92 corridor; entered the metro via I-575 during the 2000s-2010s</li>
        <li><strong>Norway rats</strong> — concentrated in the Canton historic-square commercial blocks and older Ball Ground downtown</li>
        <li><strong>Big brown bats</strong> — long-established colonies in the original 1899 Canton Mill complex, the surrounding pre-1940 worker housing, and the older Reinhardt-area homes in Waleska</li>
        <li><strong>Evening bats</strong> in older Canton mill housing</li>
        <li><strong>Tricolored bats</strong> (federally proposed for listing) along the Sharp Mountain ridgeline and the Etowah corridor</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> in residential and rural-edge areas</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Etowah corridor</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Cherokee Job Mix</h2>
      <p>Several patterns in Cherokee's call volume are distinctive enough to call out:</p>

      <h3>Pre-1900 Canton mill-housing multi-entry-point raccoon and bat work</h3>
      <p>The surviving worker housing around the original 1899 Canton Mill complex and the historic blocks around the Cherokee County Courthouse have structural features — original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, original wood soffits and pre-modern gable louvers — that produce 4-5+ raccoon and bat entry points per property. Long-established big-brown-bat colonies in Canton historic-district chimneys span 30-50+ years of continuous occupation.</p>

      <h3>Rapid Woodstock and Holly Springs roof-rat establishment</h3>
      <p>The 1990s-2010s subdivision growth across Woodstock and Holly Springs occurred during exactly the period when roof rats moved up the I-575 corridor from peninsular Florida. The result is now-mature subdivision canopy plus overhead utility infrastructure providing the connectivity roof rats need to move between properties. Neighbor-to-neighbor reinfestation via overhead utility runs is the defining suburban Cherokee rat-call pattern.</p>

      <h3>Sharp Mountain edge raccoon and squirrel pressure</h3>
      <p>The Sharp Mountain elevation-edge habitat sustains a regional source population that disperses westward into adjacent Holly Springs and inner-Cherokee subdivisions. Properties within a half-mile of the wooded eastern edge take continuous fall dispersal pressure (September-November).</p>

      <h3>Lake Allatoona shoreline raccoon source population</h3>
      <p>Cherokee's southwestern boundary along Lake Allatoona's shoreline forest produces continuous raccoon dispersal pressure into Holly Springs and southern Cherokee subdivisions. Year-round protein subsidy from shoreline foraging produces 15-25+ lb adults common in lake-adjacent properties.</p>

      <h2>Federally Protected Species in the Etowah Watershed</h2>
      <p>The <strong>Cherokee darter</strong> (federally threatened) and the <strong>Etowah darter</strong> (federally endangered) occur in the Etowah River system that drains the southern half of Cherokee County. Any work along the river corridor is subject to federal habitat protections. The federally proposed <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) appears along the Sharp Mountain ridgeline and the Etowah corridor; any encounter requires careful protocol because of the federal status.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Cherokee County rabies-vector exposure runs through the <strong>Cherokee County Health Department</strong>; <strong>Cherokee County Animal Services</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 1</strong> (Armuchee office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions), all migratory birds, and the federally listed darters and proposed-for-listing tricolored bat.`;

    faqs = [
      {
        q: 'What wildlife is most common in Cherokee County, Georgia?',
        a: 'In residential calls across Cherokee County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Roof rats are increasingly dominant in the suburban subdivisions of Woodstock and Holly Springs. Pre-1900 Canton mill housing and the 1840s-era Ball Ground downtown host long-established big-brown-bat colonies. Snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate along the Etowah River corridor and the Sharp Mountain ridgeline. Federally protected species include the Cherokee darter and Etowah darter in the river system.'
      },
      {
        q: 'Why are bat colonies so common in Canton historic homes?',
        a: 'The pre-1940 housing around the original 1899 Canton Mill complex provides classic big-brown-bat maternity habitat. Original masonry chimneys without modern caps, pre-modern gable louvers, original wood soffits with corner separation, and hand-laid brick foundations all support continuous colony occupation. Many Canton historic-district chimney colonies span 30-50+ years; daughters return to natal roosts to whelp, so colony memory is multigenerational. Long-established colonies produce inches of accumulated guano, requiring HEPA-equipped decontamination.'
      },
      {
        q: 'Is roof rat pressure worse in Woodstock than other Cherokee cities?',
        a: 'Yes — Woodstock has the highest residential roof-rat call density in Cherokee. The 1990s-2010s subdivision growth occurred during exactly the period when roof rats moved up the I-575 corridor from peninsular Florida, and the resulting now-mature canopy plus overhead utility infrastructure provides the connectivity roof rats need. Subdivision tree planting from 20-30 years ago now provides unbroken tree-to-roof bridges across most neighborhoods. Holly Springs sees similar pressure; Canton, Ball Ground, and Waleska are mostly Norway-rat-dominant in their older inner-town blocks.'
      },
      {
        q: 'Are raccoons more common near Lake Allatoona or the Etowah River?',
        a: 'Both — but the patterns differ. Lake Allatoona shoreline produces year-round protein subsidy from shoreline foraging, resulting in heavier 15-25+ lb adult raccoons in lake-adjacent Holly Springs and southwestern Cherokee properties. The Etowah River corridor sustains the broader county-wide source population with consistent fall dispersal pressure (September-November) reaching most Cherokee subdivisions. Properties within a half-mile of either water feature take heaviest pressure.'
      },
      {
        q: 'When can I evict raccoons from my Cherokee County attic?',
        a: 'Female raccoons in Cherokee County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year.'
      },
      {
        q: 'What are the legal restrictions on bat removal in Cherokee County?',
        a: 'Georgia DNR Wildlife Resources Division recommends avoiding bat exclusion during the maternity season — roughly May through August — when non-flying pups are present and would be sealed inside if exclusion went forward. This is a DNR recommendation rather than a flat statutory ban; a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window when a situation requires it, timed to avoid trapping pups. All bat exclusion in Georgia uses one-way exit devices rather than trapping, which is not a permitted method for bats. Tricolored bat encounters along the Sharp Mountain ridgeline and the Etowah corridor carry additional federal-status concerns. Cherokee contractors hold the required Georgia DNR licensing and schedule permanent exclusion outside the maternity window wherever possible.'
      },
      {
        q: 'How much does wildlife removal cost in Cherokee County?',
        a: 'Pricing varies by species and exclusion scope. Pre-1900 Canton historic-district raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Canton bat colonies run $2,500-$5,000+ once full guano remediation is included. Suburban Woodstock and Holly Springs roof-rat jobs typically run $400-$1,000+. Single-animal squirrel trap-and-release at one-entry-point homes is the floor. The variable is exclusion scope and remediation, not trapping itself. A Cherokee-licensed contractor will quote the property-specific cost during inspection.'
      },
      {
        q: 'Are there protected species in Cherokee County I should be aware of?',
        a: 'Yes. The Cherokee darter (federally threatened) and the Etowah darter (federally endangered) occur in the Etowah River system. Any work along the river corridor is subject to federal habitat protections. The federally proposed tricolored bat (Perimyotis subflavus) appears along the Sharp Mountain ridgeline and the Etowah corridor. Bald eagles and migratory birds are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. Bats are protected by both state and federal regulations during maternity season.'
      }
    ];

  } else if (countyName === 'Bibb County') {
    // Single short ecology/Fall Line paragraph — the rest of the page is built
    // around homeowner intent (see heroIntro + blockB). Wildlife essays that
    // used to repeat across blockA/blockB/extendedBody were consolidated into
    // blockB to cut total page length.
    blockA = `Bibb County sits in central Georgia at the Fall Line, where the rolling Piedmont meets the flatter Coastal Plain, about 85 miles south of Atlanta on I-75. The Ocmulgee River runs through the county and through Macon, the consolidated Macon-Bibb county seat and the regional hub for central Georgia. With a population of ${county.population.toLocaleString()}, Bibb pairs a deep stock of pre-1860 antebellum homes across Macon's Vineville, In-Town, Beall's Hill, and Pleasant Hill historic districts with the campuses of Mercer University, Wesleyan College (the first college chartered to grant degrees to women, 1836), and Middle Georgia State University. That mix of older masonry housing and the wooded Ocmulgee corridor — rather than metro-Atlanta sprawl — is what shapes the wildlife problems homeowners here run into.`;
    blockBHeading = `Common Wildlife in Bibb County`;
    blockB = `<h3>Squirrels</h3>
      <p>Eastern gray squirrels are the most common attic and chimney intruder across Macon and Bibb County, with activity climbing in late winter and again in late summer. Fox squirrels appear in residential calls alongside Eastern grays, and Southern flying squirrels turn up in older homes with open soffits and large attic volumes.</p>

      <h3>Bats in older Macon homes</h3>
      <p>Older Macon homes with original masonry chimneys commonly host long-established bat colonies — mostly big brown bats. Because bats are protected and the timing is regulated, a colony is removed by sealed-out exclusion outside the maternity season and is never trapped or sealed in. The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) — proposed for listing as endangered under the Endangered Species Act, not yet finalized as of 2026 — can occur in central Georgia, so a quick species check is part of any older-home bat job.</p>

      <h3>Rats</h3>
      <p>Norway and roof rats are common in older downtown Macon and established countywide. Central Georgia's mild winters let them breed year-round, so a lasting fix pairs trapping with sealing the gaps they use to reach attics, walls, and crawlspaces.</p>

      <h3>Raccoons &amp; the Ocmulgee corridor</h3>
      <p>The Ocmulgee River and the protected bottomland forest around Ocmulgee Mounds National Historical Park feed a steady population of raccoons, opossums, and snakes that pushes into riverside and intown neighborhoods, heaviest in fall. Raccoons are the most frequent attic and chimney call. Armadillos are now routine residential trap-and-relocate calls in Bibb County, and any alligator over four feet in the lower Ocmulgee should be referred to Georgia DNR rather than handled commercially.</p>`;
    blockC = `Coverage spans the entire Macon-Bibb consolidated footprint — including the Vineville, In-Town, Beall's Hill, Pleasant Hill, Shirley Hills, Ingleside, and Tattnall Square neighborhoods, the Mercer University and Wesleyan College campus areas, the Lake Tobesofkee shoreline, the Ocmulgee River corridor, the Payne community, and the surrounding unincorporated areas.`;
    metaTitle = `Macon Wildlife Removal — Bibb County, GA | Same-Day Service`;
    metaDescription = `Same-day wildlife removal in Bibb County, GA. Licensed Macon-Bibb pros handle raccoons, bat colonies, squirrels & snakes. Call now for a free inspection — 24/7.`;
    // Bibb-specific seasonal calendar — replaces the generic templated blockD that
    // would otherwise duplicate across all 159 Georgia counties.
    blockD = `Bibb's calls track central Georgia's mild winters. Late February through early May is peak raccoon whelping season — kits stay put and milk-dependent for about 8–10 weeks, so attic entry points aren't sealed until the young are mobile, to avoid trapping them inside. Late March brings a squirrel-activity spike around the Cherry Blossom Festival bloom, with spring breeding driving attic-entry calls into April and May. Bat exclusion is timed outside the May–August maternity period. September through November is the Ocmulgee dispersal window, when young raccoons, opossums, and snakes move into riverside neighborhoods. Mild winters keep roof rats, armadillos, and snakes active year-round, so wildlife pressure rarely takes a true winter pause.`;
    // Bibb-specific regulatory framework — replaces the generic state-level blockE.
    blockE = `Wildlife removal in Bibb County is regulated on several levels. State authority sits with the <strong>Georgia DNR Wildlife Resources Division</strong> (Fort Valley office), which licenses commercial nuisance-wildlife operators and sets seasonal rules, including the May–August bat maternity period. Public-health questions about rabies-vector exposure run through the Macon-based <strong>North Central Health District</strong>. <strong>Macon-Bibb County Animal Welfare</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife — for attic raccoons, bat colonies, or snakes, call a licensed wildlife contractor. Federal law adds protections: the <strong>Migratory Bird Treaty Act</strong> covers native birds (chimney swifts, woodpeckers, hawks, owls), the <strong>Endangered Species Act</strong> may apply to the tricolored bat documented in central Georgia, and any alligator over four feet in the lower Ocmulgee must be referred to Georgia DNR. Every contractor in our network holds the applicable Georgia DNR licensing.`;
    metaHook = `historic-home & chimney bat specialists.`;
    // {{company}} / {{phone}} are substituted in county.ejs from the assigned
    // contractor (falls back to the directory dispatch line when none is set).
    heroIntro = `Dealing with a raccoon in the attic, bats in the chimney, or squirrels in the walls in Macon or Bibb County? {{company}} — licensed, insured, and local — provides same-day inspections and humane removal across all of Bibb County. Call {{phone}} for a free inspection, available 24/7.`;
    // Contractor-agnostic trust signals shown beneath the contractor CTA. No
    // reviews or per-contractor claims — the assigned contractor can change.
    trustBadges = ['Licensed & Insured', 'Georgia DNR–Licensed', 'Same-Day Inspections', 'Free Inspections', 'Humane Removal Methods', '24/7 Emergency Response', '1-Year Exclusion Guarantee'];
    heroImage = {
      src: '/images/baby-raccoons-macon-bibb.webp',
      alt: 'Wildlife removal in Bibb County — baby raccoons safely extracted from a Macon attic during spring whelping season by a licensed contractor',
      width: 1200,
      height: 1600,
      caption: 'Spring whelping season raccoon removal in a Macon attic — a routine Bibb County call from late February through early May.',
    };

    geo = { lat: 32.8407, lon: -83.6324 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Bibb_County,_Georgia',
      'https://en.wikipedia.org/wiki/Macon,_Georgia',
    ];
    lastUpdated = '2026-05-17';
    // When the Bibb County contractor is assigned, populate this object to emit
    // the PestControl LocalBusiness schema. Leave null until a real contractor
    // is assigned — schema must not declare a fake entity.
    //   contractor = {
    //     name: 'Real Business Name',
    //     telephone: '+14785551234',
    //     image: 'https://...',            // optional logo or storefront photo
    //     priceRange: '$$',                // optional, defaults to '$$'
    //     geo: { lat: 32.84, lon: -83.63 } // optional
    //   };

    neighboringCounties = [
      { name: 'Jones County',     slug: 'jones-county',     anchor: 'Jones County wildlife removal',       blurb: 'directly to the north' },
      { name: 'Twiggs County',    slug: 'twiggs-county',    anchor: 'Twiggs County wildlife services',     blurb: 'to the east, across the Ocmulgee' },
      { name: 'Houston County',   slug: 'houston-county',   anchor: 'Houston County animal removal',       blurb: 'to the south' },
      { name: 'Crawford County',  slug: 'crawford-county',  anchor: 'Crawford County wildlife removal',    blurb: 'to the west' },
      { name: 'Monroe County',    slug: 'monroe-county',    anchor: 'Wildlife removal in Monroe County',   blurb: 'to the northwest' },
      { name: 'Peach County',     slug: 'peach-county',     anchor: 'Peach County wildlife services',      blurb: 'to the southwest' },
    ];

    // Ecology essays (Fall Line / antebellum bats / Ocmulgee corridor) were
    // consolidated into blockB to cut duplication; extendedBody now carries only
    // the authority-resource links — real outbound .gov/.org signals, no
    // duplicate prose.
    extendedBody = `
      <h2>Authority Resources for Bibb County Wildlife</h2>
      <ul class="tips-list">
        <li><a href="https://georgiawildlife.com/" target="_blank" rel="noopener">Georgia DNR Wildlife Resources Division</a> &mdash; the state agency that licenses nuisance-wildlife operators and publishes Georgia's seasonal and species-specific removal rules.</li>
        <li><a href="https://www.nps.gov/ocmu/index.htm" target="_blank" rel="noopener">Ocmulgee Mounds National Historical Park (NPS)</a> &mdash; the protected park east of Macon whose bottomland forest feeds much of Bibb's raccoon, opossum, and snake pressure.</li>
        <li><a href="https://www.northcentralhealthdistrict.org/" target="_blank" rel="noopener">North Central Health District</a> &mdash; the Macon-based public-health authority for rabies-vector exposure reporting.</li>
        <li><a href="https://www.fws.gov/species/tricolored-bat-perimyotis-subflavus" target="_blank" rel="noopener">U.S. Fish &amp; Wildlife Service &mdash; tricolored bat</a> &mdash; federal status information for the tricolored bat proposed for endangered listing in central Georgia.</li>
      </ul>`;

    faqs = [
      {
        q: 'How fast can someone come out for wildlife removal in Macon?',
        a: "Same-day inspections are usually available across Macon and Bibb County, and contractors in our network offer 24/7 emergency response for active situations — an animal loose in living space, a bat in a bedroom, or a trapped raccoon. Call for a free inspection and we'll connect you with the local pro covering your area."
      },
      {
        q: 'How do I get a raccoon out of my attic?',
        a: "A licensed pro inspects the attic and roofline, finds every entry point, and installs a one-way device that lets the raccoon out but not back in — then seals the openings permanently. During whelping season, roughly late February through early May, sealing waits until the kits are mobile, so a mother is never separated from young that would otherwise be trapped inside the walls. Trying to seal a den yourself during this window is the most common cause of a dead-animal cleanup."
      },
      {
        q: 'How do I get bats out of my house?',
        a: "Bats are removed by exclusion, not trapping: one-way devices let the colony fly out at dusk and block re-entry, after which the openings are sealed. This work is timed outside the May–August maternity period — a colony is never sealed in while flightless pups are present. Older Macon homes with original masonry chimneys are the most common roost, and any guano left behind is cleaned and sanitized as part of the job."
      },
      {
        q: 'How much does wildlife removal cost in Bibb County?',
        a: "Pricing varies by species and exclusion scope. Typical Bibb County ranges:<table style='width:100%;border-collapse:collapse;margin:14px 0 4px;font-size:0.92rem;'><thead style='background:#f1f5f9;'><tr><th style='text-align:left;padding:8px 10px;border-bottom:2px solid #cbd5e1;'>Service</th><th style='text-align:left;padding:8px 10px;border-bottom:2px solid #cbd5e1;'>Scope</th><th style='text-align:left;padding:8px 10px;border-bottom:2px solid #cbd5e1;'>Price Range</th></tr></thead><tbody><tr><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Raccoon removal</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Attic or chimney, multi-entry</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;white-space:nowrap;'>$700–$2,000+</td></tr><tr><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Bat colony exclusion</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Established colony, full guano remediation</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;white-space:nowrap;'>$3,000–$6,000+</td></tr><tr><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Rat exclusion</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Older downtown or suburban home</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;white-space:nowrap;'>$400–$1,800+</td></tr><tr><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Squirrel removal</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>Attic, single or multi-entry</td><td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;white-space:nowrap;'>$300–$900+</td></tr><tr><td style='padding:8px 10px;'>Armadillo trap-and-relocate</td><td style='padding:8px 10px;'>Per yard</td><td style='padding:8px 10px;white-space:nowrap;'>$250–$600+</td></tr></tbody></table>",
        // aText carries an HTML version restricted to tags Google's FAQPage rich-result
        // spec allows (h1-h6, br, ol, ul, li, a, p, div, b, strong, i, em). The visible
        // answer above uses a <table> for UX; this list mirrors the same data for JSON-LD.
        aText: "Pricing varies by species and exclusion scope. Typical Bibb County ranges: <ul><li><strong>Raccoon removal</strong> (attic or chimney, multi-entry): $700–$2,000+</li><li><strong>Bat colony exclusion</strong> (established colony, full guano remediation): $3,000–$6,000+</li><li><strong>Rat exclusion</strong> (older downtown or suburban home): $400–$1,800+</li><li><strong>Squirrel removal</strong> (attic, single or multi-entry): $300–$900+</li><li><strong>Armadillo trap-and-relocate</strong> (per yard): $250–$600+</li></ul>"
      },
      {
        q: 'Do you offer free inspections?',
        a: "Yes. Inspections are free — a contractor evaluates the problem, identifies entry points, and gives you a quote before any work begins."
      },
      {
        q: 'What animals do you remove?',
        a: "Raccoons, squirrels, bats, snakes, rats, opossums, armadillos, birds, moles, and more. If it's a nuisance-wildlife problem in or around your home, the local contractor handles the removal, exclusion, and cleanup."
      },
      {
        q: 'Are your contractors licensed and insured?',
        a: "Yes. Every contractor in our network is Georgia DNR-licensed and insured, and follows humane, legal removal methods."
      }
    ];

  } else if (countyName === 'Paulding County') {
    blockA = `Paulding County sits in the northwestern metropolitan Atlanta exurban arc directly west of Cobb County, with the 25,000-acre Paulding Forest Wildlife Management Area dominating the western half and the 61.5-mile Silver Comet Trail rail-trail running east-west through Hiram. With a population of ${county.population.toLocaleString()} residents, Paulding has been one of the fastest-growing counties in Georgia for two decades — what was rural farmland in the 1990s is now full suburban subdivision growth from Dallas through Hiram out to the Cobb boundary. Established in ${county.established}, the county combines pre-1900 Dallas historic-downtown courthouse-square housing, mid-century rural farmsteads now surrounded by subdivision growth, the explosive 2000s-2020s subdivision development along Highway 92 and Highway 278, and the dense state-managed forest of the Paulding Forest WMA holding the western edge.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across the maturing canopy of 2000s-era subdivisions. Southern flying squirrels appear with notable frequency in older Dallas historic-district housing. Virginia opossums shelter under decks, porches, and the deteriorating original lattice of older Dallas housing. Striped skunks are persistent under sheds and outbuildings in the rural-edge subdivisions backing up to Paulding Forest WMA, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the wooded properties along Pumpkinvine Creek and the WMA boundary. White-tailed deer reach population densities driven by overflow from the WMA that aren't seen in any north Georgia county that doesn't share a border with state-managed protected forest. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Paulding County including ${top4cities}, plus the unincorporated subdivisions throughout the county. The county's mix of Paulding Forest WMA's source-population pressure, the Silver Comet Trail's east-west wildlife corridor running through Hiram, the pre-1900 Dallas historic downtown, and the 2000s-2020s subdivision construction maturing into established roof rat and squirrel territory — combined with the Hiram-Sudderth Road retail corridor's Norway rat ecology — produces a job mix unlike most metro Atlanta exurban counties.`;
    metaTitle = `Paulding County Wildlife Removal — Dallas, Hiram GA`;
    metaDescription = `Licensed wildlife removal in Paulding County, GA — Dallas, Hiram, Braswell, Yorkville. Paulding Forest WMA + Silver Comet corridor specialists. Same-day inspection.`;

    geo = { lat: 33.9237, lon: -84.8400 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Paulding_County,_Georgia',
      'https://en.wikipedia.org/wiki/Dallas,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Cobb County',     slug: 'cobb-county',     anchor: 'Cobb County wildlife removal',        blurb: 'directly to the east' },
      { name: 'Bartow County',   slug: 'bartow-county',   anchor: 'Bartow County wildlife services',     blurb: 'to the north' },
      { name: 'Polk County',     slug: 'polk-county',     anchor: 'Polk County animal removal',          blurb: 'to the west' },
      { name: 'Haralson County', slug: 'haralson-county', anchor: 'Haralson County wildlife removal',    blurb: 'to the southwest' },
      { name: 'Carroll County',  slug: 'carroll-county',  anchor: 'Carroll County wildlife removal',     blurb: 'to the south' },
      { name: 'Douglas County',  slug: 'douglas-county',  anchor: 'Douglas County wildlife removal',     blurb: 'to the southeast' },
    ];

    extendedBody = `
      <h2>Paulding Forest WMA and the Source-Population Effect</h2>
      <p>Paulding's defining wildlife feature is the <strong>Paulding Forest Wildlife Management Area</strong> — roughly 25,000 acres of state-managed protected forest dominating the western and northwestern parts of the county, with the adjacent <strong>Sheffield Wildlife Management Area</strong> extending the protected footprint. Together they form one of the densest source populations of raccoons, white-tailed deer, opossums, coyotes, foxes, and Virginia rat snakes in the metro Atlanta exurban arc. The species disperse continuously into the residential subdivisions that have grown up along the WMA's eastern and southern edges over the past two decades.</p>
      <p>From a wildlife-removal standpoint, the WMA edge effect is what makes Paulding work different from neighboring Cobb or Bartow. Subdivisions backing directly onto WMA habitat — particularly the developments along Cartersville Highway, Brownsville Road, and the Hiram-Sudderth corridor — take continuous fall dispersal pressure during the September-November window and again during spring whelping. Every year, female raccoons whelp in subdivision attic spaces sourced from the WMA breeding population.</p>

      <h2>The Silver Comet Trail as a Wildlife Dispersal Corridor</h2>
      <p>The <strong>Silver Comet Trail</strong> — a 61.5-mile rail-trail running east-west through Hiram, built on the abandoned Seaboard Air Line Railroad bed — connects Smyrna in Cobb County all the way out to the Alabama state line. Through Paulding, the trail runs along a continuous canopy of mature trees flanking the historic rail embankment. From a wildlife-corridor perspective, this functions as a continuous lateral dispersal route that doesn't exist in counties without a comparable rail-trail.</p>
      <p>Bats forage along the trail's canopy and roost in adjacent residential structures. Eastern gray squirrels and roof rats use the connected canopy to move between subdivisions without ever touching the ground. Raccoons travel the trail at night using it as a highway between neighborhoods. The trail's adjacency to the Hiram-Sudderth Road retail corridor produces a particularly distinctive call pattern — Norway rats establishing in commercial dumpsters then migrating along the trail into residential subdivisions east and west.</p>

      <h2>Wildlife Species Present in Paulding County</h2>
      <p>Paulding residents most frequently call about animals that have moved from the WMA, the Silver Comet corridor, or the Pumpkinvine Creek tributary system into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along the Paulding Forest WMA edge subdivisions and Pumpkinvine Creek; whelping in subdivision attics February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the now-mature 2000s-era subdivision canopy; <strong>Southern flying squirrels</strong> in older Dallas historic-district housing</li>
        <li><strong>Roof rats</strong> — firmly establishing in 2000s-2020s subdivisions throughout Paulding as the species moves up the I-20 and Highway 278 corridors</li>
        <li><strong>Norway rats</strong> — concentrated in pre-1900 Dallas historic-downtown courthouse-square commercial blocks and the Hiram-Sudderth Road retail corridor along Highway 92</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1900 Dallas historic-downtown housing; smaller emerging colonies in maturing 2000s subdivisions</li>
        <li><strong>Evening bats</strong> in older Dallas housing</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> across residential and rural-edge areas; armadillos encroaching from Carroll County into southern Paulding</li>
        <li><strong>White-tailed deer</strong> at exceptional densities along the WMA edge — population overflow produces some of the highest residential deer pressure in metro Atlanta</li>
        <li><strong>Coyotes</strong> firmly established countywide, with WMA-source individuals routinely appearing in subdivision yards</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along Pumpkinvine Creek</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Paulding Job Mix</h2>
      <p>Several patterns in Paulding's call volume are distinctive:</p>

      <h3>WMA-edge subdivision raccoon work</h3>
      <p>Subdivisions backing directly onto Paulding Forest WMA take a different scope of raccoon work than subdivisions further from the protected boundary. The continuous source-population pressure means single-property exclusion fails predictably — a colony excluded from one home migrates to the next house up the street within weeks. Effective WMA-edge work plans for ongoing maintenance and prevention rather than one-shot removal.</p>

      <h3>Silver Comet Trail wildlife-corridor exclusion</h3>
      <p>Properties adjacent to the Silver Comet Trail through Hiram and out to the Cobb boundary take continuous lateral wildlife pressure from the trail's canopy. Bats, gray squirrels, and roof rats all use the trail to move between properties. Trail-adjacent residential exclusion has to address this lateral pressure, not just the property-specific entry points.</p>

      <h3>Hiram-Sudderth retail-corridor Norway rat work</h3>
      <p>The grocery, restaurant, and big-box retail concentration along Hiram-Sudderth Road (Highway 92) produces the highest-volume Norway rat work in Paulding. Dumpster ecology behind the retail blocks sustains established colonies; the proximity to the Silver Comet Trail and adjacent residential subdivisions produces commercial-to-residential rat migration that's distinct from the more contained Norway rat ecology in older historic-downtown commercial blocks.</p>

      <h3>2000s-2020s subdivision roof-rat establishment</h3>
      <p>Paulding's explosive 2000s-2020s subdivision growth has now matured into the canopy phase that supports roof rat populations. Subdivisions that were brand-new construction in 2008 are now mature-canopy properties with established roof rat activity — the species moved up the I-20 and Highway 278 corridors and is now firmly established countywide.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Paulding County rabies-vector exposure runs through the <strong>Paulding County Health Department</strong> (Cobb-Douglas Health District). <strong>Paulding County Animal Control</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 1</strong> (Armuchee office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions), the federally listed Etowah darter populations in the Etowah tributary system draining northern Paulding, and all migratory birds.`;

    faqs = [
      {
        q: 'What wildlife is most common in Paulding County, Georgia?',
        a: "In residential calls across Paulding County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Subdivisions backing onto the 25,000-acre Paulding Forest Wildlife Management Area take heavy raccoon and white-tailed deer pressure from the WMA source population. Roof rats are firmly established in 2000s-2020s subdivisions throughout the county. Norway rats concentrate in the pre-1900 Dallas historic-downtown commercial blocks and along the Hiram-Sudderth Road retail corridor. Coyotes are routine in WMA-edge subdivisions. Armadillos are encroaching from Carroll County and turn up in southern Paulding yards."
      },
      {
        q: 'Why is wildlife pressure so high in subdivisions near Paulding Forest WMA?',
        a: "The Paulding Forest WMA and adjacent Sheffield WMA together cover roughly 25,000 acres of state-managed protected forest in western and northwestern Paulding. The protected habitat sustains one of the densest source populations of raccoons, white-tailed deer, opossums, and coyotes in the metro Atlanta exurban arc — and the species disperse continuously into adjacent residential subdivisions. Subdivisions along Cartersville Highway, Brownsville Road, and the Hiram-Sudderth corridor backing onto the WMA see continuous fall dispersal pressure and spring whelping pressure that simply doesn't happen in subdivisions further from the protected boundary."
      },
      {
        q: 'How does the Silver Comet Trail affect wildlife in Paulding?',
        a: "The Silver Comet Trail is a 61.5-mile rail-trail running east-west through Hiram, built on the abandoned Seaboard Air Line Railroad bed. The trail's continuous canopy and historic rail-line embankment effectively function as a wildlife dispersal corridor connecting source habitats in Polk and Haralson counties through Paulding into Cobb. Bats forage along the trail; gray squirrels and roof rats use the connected canopy to move laterally between subdivisions; raccoons travel the corridor at night. Properties adjacent to the trail take lateral wildlife pressure that's distinct from subdivisions away from the corridor."
      },
      {
        q: 'When can I evict raccoons from my Paulding County attic?',
        a: "Paulding-area raccoon whelping runs <strong>late February through early May</strong>. Kits are immobile and milk-dependent for roughly 8-10 weeks after birth. Sealing entry points during that window separates the female from her kits and traps the kits inside the structure — both an animal-welfare problem and a near-certain decomposition cleanup if not caught early. The Paulding-specific approach during whelping season uses staged one-way exits installed only after kits are confirmed mobile and following the mother out — typically late April for early-cycle litters and mid-June for late-cycle ones. Inspection and entry-point mapping can proceed at any point in the year."
      },
      {
        q: 'Are roof rats new to Paulding County?',
        a: "Roof rats moved up the I-20 and Highway 278 corridors from metro Atlanta during the 2010s and are now firmly established in 2000s-2020s subdivision construction throughout Paulding. The county's rapid suburban growth produced the perfect conditions: 2000s-era subdivisions that were brand-new construction at the time the species was migrating northward have now reached the mature-canopy phase that supports established roof rat populations. Paulding homeowners commonly mistake initial roof-rat activity for squirrels — the diagnostic difference is overhead nighttime sounds (rats) versus daytime activity (squirrels) plus pointed half-inch droppings."
      },
      {
        q: 'How much does wildlife removal cost in Paulding County?',
        a: "Pricing varies by species and exclusion scope. Pre-1900 Dallas historic-downtown raccoon and bat work runs $700-$1,800+ for raccoons and $2,500-$5,000+ for long-established bat colonies. WMA-edge subdivision raccoon work runs $500-$1,200+ but often requires ongoing maintenance contracts because of continuous source-population pressure. Suburban roof-rat exclusion in 2000s-2020s subdivisions runs $400-$900+. Hiram-Sudderth retail corridor commercial Norway rat work runs $800-$2,500+ when foundation-level masonry exclusion and dumpster-area runway disruption are included. Armadillo trap-and-relocate in southern Paulding runs $250-$600+ per yard."
      },
      {
        q: 'Are there protected species in Paulding County I should know about?',
        a: "Yes. The federally listed Etowah darter occurs in the Etowah River tributary system draining northern Paulding — any work along these stream corridors is subject to federal habitat protections under the Endangered Species Act. The federally proposed-for-listing tricolored bat is documented in the broader Pumpkinvine Creek corridor — pre-1900 Dallas historic-downtown bat colonies should be evaluated for tricolored presence before exclusion. All bats are protected by Georgia DNR regulations during maternity season (May-August). Migratory birds (chimney swifts, hawks, owls, woodpeckers) are federally protected under the Migratory Bird Treaty Act."
      },
      {
        q: 'Is wildlife removal regulated in Paulding County?',
        a: "Yes. State-level oversight comes from the Georgia DNR Wildlife Resources Division (Region 1, Armuchee office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats during maternity periods (May-August exclusion restrictions), the Etowah darter in northern Paulding stream corridors, the federally proposed-for-listing tricolored bat, and all migratory birds. Paulding County Animal Control handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators."
      }
    ];

  } else if (countyName === 'Bartow County') {
    blockA = `Bartow County sits in the northwestern metropolitan Atlanta exurban arc, with Lake Allatoona's main basin along its eastern boundary and the Etowah River cutting through the county center. With a population of ${county.population.toLocaleString()} residents, Bartow runs from the Lake Allatoona shoreline through Cartersville (the county seat) down to the Etowah Indian Mounds State Historic Site and out to the historic 1840s-era Adairsville downtown around the Train Depot. Established in ${county.established}, the county combines pre-1940 Cartersville mill housing, the 1840s-era Adairsville historic-downtown, mid-century rural-suburban housing, and 1990s-2010s subdivision growth in southern Bartow toward the Cobb boundary. Pine Mountain and Red Top Mountain State Park anchor the eastern boundary along Lake Allatoona.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Bartow's mature canopy. Southern flying squirrels appear with notable frequency in older Cartersville mill housing and along Pine Mountain's wooded ridges. Virginia opossums shelter under decks and porches across the older Cartersville and Adairsville inner-town housing. Striped skunks are persistent under sheds and crawl spaces in the rural-edge subdivisions, and snake calls concentrate around the wooded properties along the Etowah River corridor and the Pumpkinvine Creek tributary system. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Bartow County including ${top4cities}, plus Kingston, White, and Taylorsville, and the unincorporated subdivisions throughout the county. The county's mix of pre-1940 Cartersville mill housing, the 1840s-era Adairsville historic-downtown, the Lake Allatoona shoreline lakefront properties, and the rural-suburban transition subdivisions — combined with the Etowah River corridor source population and the proximity to Sweetwater Creek State Park — means contractors here handle a continuous mix of historic-district multi-entry-point exclusion, lakefront multi-structure outbuilding work, and continuous suburban raccoon-and-squirrel residential pressure.`;
    metaTitle = `Bartow County Wildlife Removal — Cartersville, Adairsville GA`;
    metaDescription = `Licensed wildlife removal in Bartow County, GA — Cartersville, Adairsville, Euharlee, Emerson & Kingston. Lake Allatoona coverage. Same-day service.`;

    geo = { lat: 34.2435, lon: -84.8407 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Bartow_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Cobb County',     slug: 'cobb-county',     anchor: 'Cobb County wildlife removal',        blurb: 'directly to the south' },
      { name: 'Cherokee County', slug: 'cherokee-county', anchor: 'Cherokee County wildlife services',   blurb: 'to the east, sharing Lake Allatoona' },
      { name: 'Floyd County',    slug: 'floyd-county',    anchor: 'Floyd County wildlife removal',       blurb: 'to the west' },
      { name: 'Polk County',     slug: 'polk-county',     anchor: 'Polk County animal removal',          blurb: 'to the southwest' },
      { name: 'Gordon County',   slug: 'gordon-county',   anchor: 'Wildlife removal in Gordon County',   blurb: 'to the north' },
    ];

    extendedBody = `
      <h2>Bartow County's Geography Shapes Wildlife Activity</h2>
      <p>Bartow has the largest <strong>Lake Allatoona</strong> shoreline footprint of any county — the lake's main basin runs along the eastern boundary, with <strong>Red Top Mountain State Park</strong> on the lake's eastern shore providing protected hardwood forest habitat. The <strong>Etowah River</strong> cuts east-to-west through the county center, passing the <strong>Etowah Indian Mounds State Historic Site</strong> just south of Cartersville (one of the largest pre-Columbian Mississippian cultural sites in the southeast). The <strong>Allatoona Creek</strong>, <strong>Pumpkinvine Creek</strong>, and Sweetwater Creek (the north-Bartow tributary, distinct from the south-Cobb one) provide additional wildlife travel corridors throughout the county.</p>
      <p>The <strong>Pine Mountain</strong> monadnock anchors the southeastern part of the county, and <strong>Cooper's Furnace Day Use Area</strong> at the south end of Lake Allatoona is one of north Georgia's better bald eagle viewing sites. Bartow's residential housing range — pre-1940 Cartersville mill housing in the original textile-mill area, the 1840s-era Adairsville historic-downtown around the Train Depot, mid-century rural-suburban housing, and the 1990s-2010s subdivision growth in southern Bartow toward the Cobb boundary — produces a wide range of residential wildlife pressure profiles.</p>

      <h2>Wildlife Species Present in Bartow County</h2>
      <p>Bartow residents most frequently call about animals that have moved from the Lake Allatoona shoreline, the Etowah corridor, or the Pumpkinvine Creek tributary system into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along Lake Allatoona's main basin and the Etowah corridor; female raccoons whelp in Cartersville historic mill-housing chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across Bartow's mature canopy</li>
        <li><strong>Southern flying squirrels</strong> — notable in older Cartersville mill housing and along Pine Mountain's wooded ridges</li>
        <li><strong>Roof rats</strong> — establishing in southern Bartow subdivisions and the Hwy 41 corridor as the species expands northward via I-75</li>
        <li><strong>Norway rats</strong> — concentrated in the Cartersville historic-district commercial blocks and the 1840s-era Adairsville historic-downtown around the Train Depot</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1940 Cartersville mill housing and the historic Adairsville Train Depot area</li>
        <li><strong>Evening bats</strong> in older mill-housing blocks</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> across residential and rural-edge areas</li>
        <li><strong>Bald eagles</strong> nesting at Lake Allatoona's main basin, particularly viewable from Cooper's Furnace Day Use Area</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> and the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Etowah and Pumpkinvine Creek corridors</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Bartow Job Mix</h2>
      <p>Several patterns in Bartow's call volume are distinctive enough to call out:</p>

      <h3>Lake Allatoona shoreline multi-structure work in Euharlee</h3>
      <p>Euharlee sits directly on Lake Allatoona's southern shore, with lakefront properties having boathouses, dock-side sheds, detached lakefront garages, and screened porches that each represent a separate possible wildlife access route. Effective Euharlee exclusion plans inspect every structure on the property; a colony excluded from one structure frequently relocates to another on the same property.</p>

      <h3>Pre-1940 Cartersville mill-housing multi-entry-point work</h3>
      <p>The original textile-mill housing around the Cartersville mill site, the historic blocks along Tennessee Street, and the older homes along Cherokee Avenue have structural features — original masonry chimneys, hand-laid brick foundations with pointing failures, original wood soffits with corner separation, pre-modern gable louvers — that produce 4-5+ raccoon, bat, and squirrel entry points per property. Long-established big-brown-bat colonies span 30-50+ years.</p>

      <h3>1840s-era Adairsville Train Depot bat colonies</h3>
      <p>The historic 1840s-era downtown around the Adairsville Train Depot and the surrounding pre-1900 brick storefronts and adjacent housing host some of the longest-established big-brown-bat colonies in metro Atlanta — many spanning 50+ years of continuous occupation in original brick storefront construction.</p>

      <h3>Roof rat range expansion in southern Bartow</h3>
      <p>Southern Bartow subdivisions along the Hwy 41 corridor (toward the Cobb boundary) are at the leading edge of roof rat range expansion as the species moves north along I-75. Properties here are seeing roof-rat establishment for the first time, often without homeowners recognizing the species.</p>

      <h2>Federally Protected Species in Bartow's Watersheds</h2>
      <p>The <strong>Cherokee darter</strong> (federally threatened) and the <strong>Etowah darter</strong> (federally endangered) occur in the Etowah and Allatoona Creek systems draining Bartow County. Any work along these corridors is subject to federal habitat protections. <strong>Bald eagles</strong> nest at Lake Allatoona's main basin and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act; Cooper's Furnace Day Use Area is one of north Georgia's better viewing sites.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Bartow County rabies-vector exposure runs through the <strong>Bartow County Health Department</strong>; <strong>Bartow County Animal Services</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under the <strong>Georgia DNR Wildlife Resources Division</strong>. Georgia DNR recommends avoiding bat exclusion April 1–July 31, when flightless pups are present — a recommendation rather than a flat statutory ban; if exclusion is necessary during that window, it must be carried out by a licensed Nuisance Wildlife Control Operator. Federal protections also apply to bald eagles and the federally listed Cherokee and Etowah darters.`;

    faqs = [
      {
        q: 'What wildlife is most common in Bartow County, Georgia?',
        a: 'In residential calls across Bartow County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Roof rats are establishing in southern Bartow subdivisions; Norway rats remain dominant in older Cartersville and Adairsville commercial corridors. Lake Allatoona shoreline properties see heavy raccoon and bat pressure from the wooded shoreline source population. Long-established big-brown-bat colonies are common in pre-1940 Cartersville mill housing and the 1840s-era Adairsville Train Depot area. Snake calls concentrate along the Etowah corridor and Pumpkinvine Creek.'
      },
      {
        q: 'Are raccoons more common on Lake Allatoona properties in Euharlee?',
        a: 'Yes, measurably. Lake Allatoona\'s shoreline forest sustains one of the densest year-round raccoon source populations in north Georgia, and Euharlee lakefront properties take continuous pressure from this source. Year-round protein subsidy from shoreline foraging produces 15-25+ lb adult raccoons. Female raccoons specifically select lakefront attics over natural den sites during spring whelping. Properties with boathouses, screened porches, and dock-attached structures see raccoon presence even when the main house is well sealed — multi-structure exclusion is the rule for Euharlee lakefront work.'
      },
      {
        q: 'How old are bat colonies in Cartersville mill housing?',
        a: 'Cartersville pre-1940 mill-housing chimney colonies are routinely 30-50+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. The first noticeable sign is typically guano accumulation on siding below an entry point, a single bat appearing in living space, or summer-time odor from the attic. The 1840s-era Adairsville Train Depot area hosts colonies that span 50+ years of continuous occupation in some original brick storefronts.'
      },
      {
        q: 'Is roof rat pressure new to southern Bartow?',
        a: 'Relatively. Roof rats moved up the I-75 corridor from peninsular Florida during the 2000s-2010s and are now establishing in southern Bartow subdivisions along the Hwy 41 corridor. Properties here are seeing roof-rat presence for the first time, often without homeowners recognizing the species — they assume the activity is squirrels or Norway rats. The defining diagnostic is pointed-end half-inch droppings (versus blunt 3/4-inch Norway droppings) and overhead activity in attics and ceiling cavities (versus Norway rat ground-level activity).'
      },
      {
        q: 'When can I evict raccoons from my Bartow County attic?',
        a: 'Female raccoons in Bartow County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year. Lake Allatoona shoreline properties may need wider perimeter exclusion than typical because of the continuous source-population pressure.'
      },
      {
        q: 'What are the legal restrictions on bat removal in Bartow County?',
        a: 'Georgia DNR recommends avoiding bat exclusion during the maternity season — April 1–July 31 — when flightless pups are present and could be sealed inside if exclusion went forward. This is a DNR recommendation rather than a flat statutory ban: if exclusion is necessary during that window, it must be performed by a licensed Nuisance Wildlife Control Operator. All bat exclusion in Georgia uses one-way valves rather than trapping, since bats are protected under both state and federal regulations. Long-established Cartersville mill-housing and Adairsville Train Depot-area colonies are best handled with staged exclusion outside the April 1–July 31 window — generally late summer through early spring. Bartow contractors hold the required Georgia DNR licensing.'
      },
      {
        q: 'How much does wildlife removal cost in Bartow County?',
        a: 'Pricing varies by species and exclusion scope. Pre-1940 Cartersville mill-housing raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Cartersville and Adairsville bat colonies run $2,500-$5,000+ once full guano remediation is included. Euharlee lakefront multi-structure jobs (main house plus boathouse plus detached garage) frequently run $3,000-$6,000+. Newer southern Bartow subdivision roof-rat jobs typically run $400-$900+. The variable is exclusion scope and remediation.'
      },
      {
        q: 'Are there protected species in Bartow County I should be aware of?',
        a: 'Yes. The Cherokee darter (federally threatened) and the Etowah darter (federally endangered) occur in the Etowah and Allatoona Creek systems. Any work along these corridors is subject to federal habitat protections. Bald eagles nest at Lake Allatoona\'s main basin and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act — Cooper\'s Furnace Day Use Area is one of north Georgia\'s better viewing sites. All bats are protected under Georgia DNR regulations, which recommend avoiding exclusion during the April 1–July 31 maternity season, when flightless pups are present. Migratory birds require federal Migratory Bird Treaty Act permits for any active take.'
      }
    ];

  } else if (countyName === 'Clarke County') {
    blockA = `Clarke County sits in the northeastern Georgia Piedmont about 70 miles east of Atlanta, anchored by the University of Georgia and the city of Athens — Georgia's flagship university and the dominant economic, cultural, and demographic driver of the entire county. With a population of ${county.population.toLocaleString()} residents, Clarke is one of Georgia's smallest counties by area at about 124 square miles, but its concentration of pre-1860 antebellum and Victorian historic housing — particularly in the Cobbham, Boulevard, Bloomfield, and Five Points neighborhoods, and along Milledge Avenue — gives it one of the deepest historic-residential footprints in the state. Established in ${county.established}, Clarke combines that pre-1860 Athens historic core with the UGA campus's continuous mature canopy, pre-1900 mill-village housing in East Athens and Whitehall, mid-century Five Points and Normaltown construction, and 1990s-2010s subdivision growth on the eastern and northern edges of the county.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Athens's mature oak-hickory canopy, with twin breeding-cycle peaks in February-March and August-September driving twin call peaks. Southern flying squirrels appear with notable frequency in pre-1860 Athens historic housing — Cobbham, Boulevard, Bloomfield, and the Milledge Avenue corridor in particular. Virginia opossums shelter under decks and porches across the older mid-century Five Points and Normaltown housing. Striped skunks are persistent under sheds and crawl spaces in the suburban-and-rural-edge sections of eastern and northern Clarke, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate along the North Oconee, Middle Oconee, and Sandy Creek corridors. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Clarke County including ${top4cities}, plus the unified Athens-Clarke County footprint. The county's mix of pre-1860 antebellum and Victorian historic housing in Cobbham, Boulevard, Bloomfield, Five Points, and along Milledge Avenue, the UGA campus mature canopy, pre-1900 mill-village housing in East Athens and Whitehall, mid-century Five Points and Normaltown neighborhoods, and 1990s-2010s subdivision growth on the eastern and northern edges — combined with the North Oconee River and Middle Oconee River corridors and the Sandy Creek tributary system — means contractors here handle a uniquely mixed call profile spanning multi-decade historic-chimney bat colonies, urban Norway rat work in the downtown commercial corridor and UGA campus area, and continuous suburban raccoon-and-squirrel residential pressure.`;
    metaTitle = `Clarke County Wildlife Removal — Athens, Winterville GA`;
    metaDescription = `Licensed wildlife removal in Clarke County, GA — Athens, Winterville, Bogart & Whitehall. UGA-area historic housing coverage. Same-day humane service.`;

    geo = { lat: 33.9519, lon: -83.3576 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Clarke_County,_Georgia',
      'https://en.wikipedia.org/wiki/Athens,_Georgia'
    ];

    neighboringCounties = [
      { name: 'Madison County',     slug: 'madison-county',     anchor: 'Madison County wildlife removal',     blurb: 'directly to the north' },
      { name: 'Oglethorpe County',  slug: 'oglethorpe-county',  anchor: 'Oglethorpe County wildlife services', blurb: 'to the east' },
      { name: 'Oconee County',      slug: 'oconee-county',      anchor: 'Oconee County animal removal',        blurb: 'directly to the south and west, sharing the Oconee River' },
      { name: 'Jackson County',     slug: 'jackson-county',     anchor: 'Jackson County wildlife removal',     blurb: 'to the northwest' },
    ];

    extendedBody = `
      <h2>Clarke County's Geography Shapes Athens-Area Wildlife Activity</h2>
      <p>Clarke County is unique in Georgia because of how its housing-and-habitat range stretches from one of the state's densest pre-1860 antebellum and Victorian historic-residential cores through a continuous-canopy university campus and out to suburban-and-rural-edge subdivisions — all within a single 124-square-mile county. The <strong>North Oconee River</strong> and <strong>Middle Oconee River</strong> meet just south of Athens to form the Oconee River; the wooded river corridors function as continuous wildlife travel routes through the county. <strong>Sandy Creek</strong> and the <strong>Sandy Creek Park</strong> preserve give east-central Clarke a substantial preserved-canopy source habitat. The <strong>State Botanical Garden of Georgia</strong> — a UGA installation on the southwestern edge of Athens — is another major preserved-canopy zone that drives wildlife dispersal pressure into adjacent neighborhoods.</p>
      <p>The result is a county where Athens's pre-1860 historic-housing density, the UGA campus canopy, the river-corridor source populations, and the eastern-and-northern subdivision growth all combine to produce continuous year-round residential wildlife call volume. Clarke has the highest residential-wildlife call density per capita in northeast Georgia.</p>

      <h2>Pre-1860 Athens Historic Housing and Multi-Decade Bat Colonies</h2>
      <p>The pre-1860 antebellum and Victorian residential blocks of <strong>Cobbham</strong>, <strong>Boulevard</strong>, <strong>Bloomfield</strong>, the streets along <strong>Milledge Avenue</strong>, and the older sections of <strong>Five Points</strong> are the most concentrated multi-decade big-brown-bat (<em>Eptesicus fuscus</em>) maternity habitat in northeast Georgia. Original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, original wood soffits with corner separation, and pre-modern gable louvers without screen backing all support continuous colony occupation spanning <strong>50-100+ years</strong>. Pre-1860 Athens wiring runs (knob-and-tube remnants, early Romex, undersized neutrals) are particularly vulnerable to chew damage, making chewed-Romex fire risk a more urgent concern in Athens historic housing than in suburban-edge subdivisions.</p>

      <h2>Wildlife Species Present in Clarke County</h2>
      <p>Clarke residents most frequently call about animals that have moved from the river corridors, the UGA campus canopy, the Sandy Creek Park area, or the eastern Clarke wooded subdivisions into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along the North Oconee and Middle Oconee corridors and Sandy Creek; female raccoons whelp in pre-1860 Athens chimneys and mid-century attics from late February through May every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across Athens's mature oak-hickory canopy and the UGA campus, with twin breeding-cycle peaks (February-March, August-September)</li>
        <li><strong>Southern flying squirrels</strong> — appear with notable frequency in pre-1860 Cobbham, Boulevard, Bloomfield, and Milledge Avenue housing</li>
        <li><strong>Big brown bats and evening bats</strong> — established multi-decade colonies in pre-1860 Athens chimney stock</li>
        <li><strong>Norway rats</strong> — dominant in the downtown Athens commercial corridor and UGA campus-adjacent food-service areas</li>
        <li><strong>Roof rats</strong> — establishing in 1990s-2010s subdivisions on eastern and northern Clarke edges</li>
        <li><strong>Virginia opossums</strong> — under decks and in crawlspaces across mid-century Five Points and Normaltown housing</li>
        <li><strong>Striped skunks</strong> — under sheds, crawl spaces, and outbuildings across suburban-and-rural-edge Clarke</li>
        <li><strong>Snakes</strong> — eastern rat snakes county-wide; copperheads concentrated along North Oconee, Middle Oconee, and Sandy Creek corridors</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Clarke Job Mix</h2>

      <h3>Multi-decade pre-1860 Athens chimney bat colonies</h3>
      <p>Athens pre-1860 antebellum and Victorian chimney stock — Cobbham, Boulevard, Bloomfield, Milledge Avenue, older Five Points — hosts some of the longest-established residential bat colonies in north Georgia. Daughter bats return to natal roosts to whelp, and individual chimneys host colonies that span 50-100+ years across changes in property ownership. Georgia DNR maternity-season restrictions (May-August) plus federal Endangered Species Act protections (tricolored bats are documented in the broader Northeast Georgia Piedmont region) make Clarke bat work the most regulated wildlife work in the county.</p>

      <h3>Downtown Athens and UGA campus Norway rat density</h3>
      <p>Downtown Athens's commercial corridor and the food-service blocks adjacent to UGA campus sustain year-round Norway rat populations driven by restaurant and dumpster ecology. Properties within a quarter mile of the downtown corridor or the campus food-service blocks see consistent Norway rat pressure that frequently requires expanded-perimeter exclusion plans rather than standard single-property treatment.</p>

      <h3>Roof rat establishment in eastern and northern Clarke subdivisions</h3>
      <p>Roof rats moved up the I-85 / GA-316 corridor from the Atlanta metro and are now establishing in 1990s-2010s subdivisions on the eastern and northern edges of Clarke. Continuous canopy along the North Oconee and Middle Oconee river corridors reinforces tree-to-roof bridge habitat. Treatment requires both attic exclusion and tree-trim review (4+ feet of clearance from roofline) plus utility-line inspection.</p>

      <h3>Coyote presence in undeveloped Clarke acreage</h3>
      <p>Coyote sightings are routine across undeveloped Clarke acreage and along the Madison and Oglethorpe county boundaries. Most calls are driven by missing cats, daytime sightings near schools, or den activity in stormwater easements and along the river corridors. Resolutions typically combine hazing, food-source removal, and den-site disturbance.</p>

      <h2>Clarke Wildlife Regulations — State and Federal</h2>
      <p>Public-health authority for Clarke County rabies-vector exposure runs through the <strong>Northeast Health District</strong> of the Georgia Department of Public Health. Athens-Clarke County Animal Services handles domestic-animal complaints (stray dogs, bite reports, animal cruelty) and licensing/vaccination compliance, but does not respond to most nuisance wildlife situations — those are referred to private licensed wildlife removal contractors. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division</strong> licensing — Region 2 (Gainesville office) handles Clarke County. Federal protections apply to bats during maternity periods (May-August exclusion restrictions), all migratory birds, and the federally proposed tricolored bat. Every contractor in this directory operating in Clarke County holds the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Clarke County, Georgia?',
        a: 'Eastern gray squirrels in attics top the call volume because of the continuous mature oak-hickory canopy across Athens, the UGA campus, and the older mid-century neighborhoods. Raccoons in attics and pre-1860 chimneys are second-most-common, especially during kit season (late February through May). Big brown bat colonies in pre-1860 Athens historic chimney stock — Cobbham, Boulevard, Bloomfield, Milledge Avenue — produce a distinctive Athens call profile, with multi-decade colonies routinely spanning 50-100+ years. Norway rats dominate downtown Athens commercial blocks and UGA campus-adjacent food-service areas; roof rats are establishing in 1990s-2010s subdivisions on the eastern and northern Clarke edges.'
      },
      {
        q: 'Why are Athens historic-district wildlife jobs more expensive than typical suburban work?',
        a: 'Three reasons. Pre-1860 Athens housing routinely has 4-6+ entry points per property (vs 1-2 in newer suburban construction), historic-district decontamination scope is larger because attic insulation absorbs years of urine and droppings, and lath-and-plaster wall construction in the oldest stock makes wall-cavity dead-animal recoveries more complex and expensive than modern drywall recoveries. Pre-1860 antebellum and Victorian chimney work — particularly when multi-decade big-brown-bat colonies are involved — frequently requires substantial guano remediation. Historic-district preservation considerations apply to any visible exterior work in the recognized Athens historic districts.'
      },
      {
        q: 'How do I get rid of bats in my Athens chimney without hurting them?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Georgia carry rabies risk, are protected by federal law during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. Pre-1860 Athens housing — Cobbham, Boulevard, Bloomfield, and the Milledge Avenue corridor — is the classic substrate for big brown bat maternity colonies forming in masonry chimneys. Georgia DNR restricts active exclusion during the maternity period (May through August). A licensed contractor will typically schedule work for April or September through mid-October, install one-way exit devices, and seal the structure once the colony has left. Long-established Athens colonies (50-100+ years in the same chimney) can produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion.'
      },
      {
        q: 'How much does wildlife removal cost in Clarke County?',
        a: 'Standard Athens suburban-area wildlife jobs run $400-$1,500+ for trapping, exclusion, and entry-point sealing. Pre-1860 Athens historic-district properties trend $700-$2,000+ because of multi-entry profiles and original masonry chimney work. Commercial Norway rat work in the downtown Athens corridor and UGA campus-adjacent food-service areas runs $500-$3,000+ depending on scope. Bat exclusion in pre-1860 Athens chimney stock with multi-decade colonies runs $1,000-$5,000+ because of larger colony sizes, more entry points, and substantial guano remediation. Each contractor provides property-specific estimates.'
      },
      {
        q: 'Are there protected species in Clarke County I should be aware of?',
        a: 'Yes. All bats are protected by Georgia DNR regulations during maternity season (May-August), and the federally proposed tricolored bat (Perimyotis subflavus) is documented in the broader Northeast Georgia Piedmont region — pre-1860 Athens housing colonies should be evaluated for tricolored presence before exclusion. Migratory birds (woodpeckers, swallows, chimney swifts, hawks, owls) are federally protected under the Migratory Bird Treaty Act and require non-lethal deterrents or USDA depredation permits. The North Oconee and Middle Oconee River systems are protected stream corridors with state and federal habitat regulations.'
      }
    ];

  } else if (countyName === 'Carroll County') {
    blockA = `Carroll County sits in the far western metropolitan Atlanta exurban arc, on the Alabama border west of the Chattahoochee River, with I-20 cutting east-west through the northern portion of the county. With a population of ${county.population.toLocaleString()} residents, Carroll runs from Carrollton's antebellum and Victorian Maple Street Historic District core (anchored by the University of West Georgia) through the 1850s-era Bowdon historic core, the pre-1900 Whitesburg cotton-mill town, and the explosive I-20 corridor subdivision growth between Villa Rica and Temple, out to the rural agricultural and Tallapoosa River basin landscape of southern and western Carroll. Established in ${county.established}, the county combines pre-1860 Carrollton historic housing, the 1850s Bowdon and pre-1900 Whitesburg cotton-mill town housing, mid-century rural housing, and the I-20 corridor subdivision growth from the past 30 years.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Carroll's mature canopy and the University of West Georgia campus area. Southern flying squirrels appear with notable frequency in older Maple Street Historic District housing. Virginia opossums shelter under decks and porches across the older inner-Carrollton, Bowdon, and Whitesburg housing stock. Armadillos are firmly established countywide and routinely root up lawns, undermine foundations, and damage landscaping — Carroll has been the established source for armadillo dispersal across north Georgia for decades. Striped skunks are persistent under sheds, crawl spaces, and agricultural outbuildings in the rural-edge subdivisions and farm properties, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the wooded properties along the Chattahoochee River corridor and Little Tallapoosa River. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Carroll County including ${top4cities}, plus Whitesburg, Mount Zion, and Roopville, and the unincorporated rural areas throughout the county. The county's mix of pre-1860 Carrollton Maple Street Historic District antebellum and Victorian housing, the 1850s Bowdon and pre-1900 Whitesburg historic-mill cores, the University of West Georgia student-housing district, mid-century rural housing, the I-20 corridor subdivision growth, and the substantial rural-agricultural acreage — combined with the Chattahoochee and Tallapoosa river-corridor source populations and Carroll's exceptional armadillo establishment — means contractors here handle a uniquely mixed call profile of historic-district multi-entry-point exclusion, armadillo trapping, suburban roof-rat work, rural beaver dam management, and continuous raccoon-and-squirrel residential pressure.`;
    metaTitle = `Carroll County Wildlife Removal — Carrollton, Villa Rica GA`;
    metaDescription = `Licensed wildlife removal in Carroll County, GA — Carrollton, Villa Rica, Bowdon & Temple. Armadillo, raccoon, bat & beaver service. Same-day humane response.`;

    geo = { lat: 33.5805, lon: -85.0766 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Carroll_County,_Georgia',
      'https://en.wikipedia.org/wiki/Carrollton,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Douglas County',   slug: 'douglas-county',   anchor: 'Douglas County wildlife removal',     blurb: 'directly to the east' },
      { name: 'Paulding County',  slug: 'paulding-county',  anchor: 'Paulding County wildlife services',   blurb: 'to the northeast' },
      { name: 'Haralson County',  slug: 'haralson-county',  anchor: 'Haralson County animal removal',      blurb: 'to the north' },
      { name: 'Coweta County',    slug: 'coweta-county',    anchor: 'Coweta County wildlife removal',      blurb: 'to the southeast' },
      { name: 'Heard County',     slug: 'heard-county',     anchor: 'Heard County wildlife removal',       blurb: 'to the south' },
    ];

    extendedBody = `
      <h2>Carroll County's Geography Shapes Wildlife Activity</h2>
      <p>Carroll sits at the far western edge of metro Atlanta's commuter belt — about 50 miles west of downtown via I-20, with the Alabama state line forming the western boundary and the <strong>Chattahoochee River</strong> forming the eastern boundary that separates Carroll from Douglas and Coweta. <strong>I-20</strong> cuts east-west through the northern portion of the county and drives the residential-development pattern: 1990s-2010s subdivisions cluster along the corridor between Villa Rica and Temple, with substantial rural-agricultural acreage filling the southern and western portions of the county.</p>
      <p>Carrollton (the county seat) anchors the county's most concentrated historic-housing inventory. The <strong>Maple Street Historic District</strong> — antebellum and Victorian residences clustered around the streets radiating from the original courthouse square — has one of west Georgia's highest concentrations of pre-1860 substantially-built housing. The <strong>University of West Georgia</strong> (UWG) campus and the surrounding student-housing district are immediately adjacent and contribute their own distinctive year-round wildlife exclusion call profile. Beyond Carrollton, the 1850s-era <strong>Bowdon historic core</strong> in southwestern Carroll and the pre-1900 <strong>Whitesburg cotton-mill town</strong> in southeastern Carroll provide additional pre-1900 brick storefront and worker housing. The <strong>Little Tallapoosa River</strong> cuts through the county center; the <strong>Tallapoosa River basin</strong> drains the western half of the county into Alabama; and the <strong>Carrollton GreenBelt</strong> 18-mile loop trail circles the city through preserved greenspace.</p>

      <h2>Wildlife Species Present in Carroll County</h2>
      <p>Carroll residents most frequently call about animals that have moved from the Chattahoochee corridor, the Little Tallapoosa River, the Tallapoosa basin, or the Maple Street Historic District into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Armadillos</strong> — Carroll is the established source for armadillo dispersal across north Georgia; densities here are higher than anywhere else in the metro-Atlanta fringe, and lawn-rooting damage is the single highest-volume seasonal call category</li>
        <li><strong>Raccoons</strong> — heaviest densities along the Chattahoochee corridor on the eastern boundary and the Little Tallapoosa River; female raccoons whelp in Maple Street Historic District antebellum-era masonry chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the county's mature canopy and the UWG campus area; <strong>Southern flying squirrels</strong> in older Maple Street Historic District housing and rural barn structures</li>
        <li><strong>Roof rats</strong> — establishing along the I-20 corridor between Villa Rica and Temple as the species expands westward from metro Atlanta</li>
        <li><strong>Norway rats</strong> — concentrated in pre-1860 Carrollton historic-square commercial blocks, the Bowdon historic-downtown, and Whitesburg historic-downtown</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1860 Maple Street Historic District antebellum chimneys (some 30-50+ years of continuous occupation), the 1850s Bowdon historic-core housing, and pre-1900 Whitesburg cotton-mill town housing</li>
        <li><strong>Evening bats</strong> in older Carrollton, Bowdon, and Whitesburg housing</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong> across residential, rural-edge, and agricultural-outbuilding areas</li>
        <li><strong>Beavers</strong> — substantial populations throughout the Tallapoosa River basin in western Carroll, producing regular dam-and-flooding calls at rural roads, agricultural drainage, and lakefront properties</li>
        <li><strong>Coyotes</strong> firmly established countywide; routine at rural homesteads, agricultural outbuildings, and wooded subdivision edges</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Chattahoochee and Little Tallapoosa corridors</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Carroll Job Mix</h2>
      <p>Several patterns in Carroll's call volume are distinctive enough to call out:</p>

      <h3>Armadillo lawn-rooting and foundation damage</h3>
      <p>Carroll is the established armadillo capital of north Georgia. The species has been firmly established in Carroll for decades and continues to disperse eastward into Douglas, northward into Paulding, and northwestward into Haralson and Polk. Within Carroll itself, armadillo damage is the single highest-volume seasonal call category — extensive lawn rooting (turf flipped over in 6-12 inch divots searching for grubs and earthworms), foundation undermining where they burrow next to slabs and crawl-space walls, and damage to landscape plantings. Trap-and-relocate is the standard resolution; structural exclusion of foundation gaps is the long-term fix.</p>

      <h3>Maple Street Historic District antebellum and Victorian multi-entry-point work</h3>
      <p>Carrollton's Maple Street Historic District housing has structural features — original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, original wood soffits, pre-modern gable louvers without screen backing — that produce 4-5+ raccoon, bat, and squirrel entry points per property. Custom-fabricated stainless-steel chimney caps for pre-1860 chimneys are typical scope items, and licensed-electrician follow-up is required where chewed wiring is found on the older Romex.</p>

      <h3>Bowdon and Whitesburg historic-mill town bat and Norway rat work</h3>
      <p>The 1850s Bowdon historic core and the pre-1900 Whitesburg cotton-mill town housing host long-established big-brown-bat colonies and persistent Norway rat populations. The historic-district housing-and-commercial mix produces the same multi-decade colony profile as Carrollton's Maple Street historic core.</p>

      <h3>Tallapoosa River basin beaver dam management</h3>
      <p>Beavers maintain substantial populations throughout the Tallapoosa River basin in western Carroll, producing recurring dam-and-flooding calls at rural roads, agricultural drainage culverts, and lakefront properties. Resolutions typically combine dam removal, deterrent fencing of preferred vegetation, and pond-leveler installations where flooding affects critical infrastructure.</p>

      <h3>I-20 corridor roof-rat establishment</h3>
      <p>Subdivisions along the I-20 corridor between Villa Rica and Temple are at the leading western edge of roof rat range expansion as the species moves westward from metro Atlanta. Properties along the corridor are seeing roof-rat establishment in 1990s-2010s subdivision construction, often without homeowners recognizing the species — they assume the activity is squirrels.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Carroll County rabies-vector exposure runs through the <strong>Carroll County Health Department</strong> (West Central Health District); <strong>Carroll County Animal Services</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 4</strong> (Fort Valley office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions) and all migratory birds.`;

    faqs = [
      {
        q: 'What wildlife is most common in Carroll County, Georgia?',
        a: "In residential calls across Carroll County, armadillos drive the highest seasonal call volume — Carroll is the established armadillo source for north Georgia and the species is firmly entrenched countywide. Eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Pre-1860 Carrollton Maple Street Historic District housing hosts long-established big-brown-bat colonies in original masonry chimneys; the 1850s Bowdon historic-core and pre-1900 Whitesburg cotton-mill town housing host similar colonies. Roof rats are establishing along the I-20 corridor between Villa Rica and Temple. Beavers in the Tallapoosa basin produce regular dam-management calls in western Carroll."
      },
      {
        q: 'Why is the armadillo population so heavy in Carroll County?',
        a: "Carroll has been the established armadillo source for north Georgia for decades. Nine-banded armadillos (Dasypus novemcinctus) expanded northward from Florida and the Gulf Coast through the 20th century, and west Georgia's mild winters and sandy-loam soils gave them ideal conditions for permanent establishment ahead of the surrounding counties. From Carroll the species has continued dispersing eastward into Douglas, northward into Paulding, and northwestward into Haralson and Polk. Within Carroll, lawn-rooting and foundation undermining are the dominant complaints — armadillo activity here is far heavier and more persistent than in any neighboring county."
      },
      {
        q: 'How old are the bat colonies in Carrollton historic homes?',
        a: 'Maple Street Historic District antebellum-era chimney colonies are routinely 30-50+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. Bowdon and Whitesburg historic-district colonies span similar timeframes. Long-established colonies produce inches of accumulated guano, requiring HEPA-equipped decontamination after exclusion is complete.'
      },
      {
        q: 'Are roof rats new to Carroll County?',
        a: 'Relatively. Roof rats moved westward along the I-20 corridor from metro Atlanta during the 2010s and are now establishing in I-20 corridor subdivisions between Villa Rica and Temple. Properties here are seeing roof-rat presence for the first time, often without homeowners recognizing the species — they assume the activity is squirrels or Norway rats. The defining diagnostic is pointed-end half-inch droppings (versus blunt 3/4-inch Norway droppings) and overhead activity in attics and ceiling cavities.'
      },
      {
        q: 'When can I evict raccoons from my Carroll County attic?',
        a: 'Female raccoons in Carroll County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year.'
      },
      {
        q: 'Do contractors handle beaver problems in western Carroll?',
        a: 'Yes. The Tallapoosa River basin and its tributary creeks throughout western Carroll sustain substantial beaver populations, and dam-and-flooding calls at rural roads, agricultural drainage culverts, and lakefront properties are a routine part of the contractor workload. Resolutions typically combine dam removal, deterrent fencing of preferred vegetation (cottonwood, willow, alder), and pond-leveler installation where flooding affects critical infrastructure. Beavers are protected under Georgia DNR trapping-season regulations; commercial nuisance work is handled under Nuisance Wildlife Control Permits.'
      },
      {
        q: 'How much does wildlife removal cost in Carroll County?',
        a: 'Pricing varies by species and exclusion scope. Armadillo trap-and-relocate runs $250-$600+ per yard depending on burrow count and foundation-exclusion needs. Pre-1860 Maple Street Historic District raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Carrollton, Bowdon, and Whitesburg bat colonies run $2,500-$5,000+ once full guano remediation is included. Suburban I-20-corridor roof-rat jobs typically run $400-$900+. Beaver dam removal and pond-leveler installation in western Carroll runs $800-$3,500+ depending on access and scope.'
      },
      {
        q: 'Is wildlife removal regulated in Carroll County?',
        a: 'Yes. State-level oversight comes from the Georgia DNR Wildlife Resources Division (Region 4, Fort Valley office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats during maternity periods (May-August exclusion restrictions) and all migratory birds (Canada geese, owls, hawks, woodpeckers). Carroll County Animal Services handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators.'
      }
    ];

  } else if (countyName === 'Coweta County') {
    blockA = `Coweta County sits in the southwestern metropolitan Atlanta exurban arc, with the Chattahoochee River along its western boundary and I-85 cutting north-south through the county center. With a population of ${county.population.toLocaleString()} residents, Coweta runs from the historic Newnan downtown core (locally known as the "City of Homes" for its exceptional density of antebellum and Victorian residences) through the surrounding 1990s-2010s subdivision growth corridor and out to Senoia's pre-1900 brick storefronts (used as a filming location for The Walking Dead). Established in ${county.established}, the county combines pre-1860 Newnan historic housing, mid-century Senoia and rural-edge construction, and the explosive I-85 corridor subdivision growth from the past 30 years.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Coweta's mature canopy, with twin breeding-cycle peaks driving twin call peaks. Southern flying squirrels appear with notable frequency in older Newnan and Senoia historic-district housing. Virginia opossums shelter under decks and porches across the older inner-Newnan housing stock. Striped skunks are persistent under sheds and crawl spaces in the rural-edge subdivisions, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the wooded properties along the Chattahoochee River corridor. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Coweta County including ${top4cities}, plus Moreland, Turin, and Haralson, and the unincorporated subdivisions throughout the county. The county's mix of pre-1860 Newnan "City of Homes" antebellum and Victorian historic housing, the pre-1900 Senoia historic district, mid-century rural-edge construction, and the 1990s-2010s I-85 corridor subdivision growth — combined with the Chattahoochee River source population — means contractors here handle a continuous mix of historic-district multi-entry-point exclusion, suburban roof-rat work, and continuous raccoon-and-squirrel residential pressure.`;
    metaTitle = `Coweta County Wildlife Removal — Newnan, Senoia GA`;
    metaDescription = `Licensed wildlife removal in Coweta County, GA — Newnan, Senoia, Sharpsburg, Grantville. Same-day humane service. Call now.`;

    geo = { lat: 33.3793, lon: -84.7641 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Coweta_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Fulton County',     slug: 'fulton-county',     anchor: 'Fulton County wildlife removal',      blurb: 'directly to the north' },
      { name: 'Douglas County',    slug: 'douglas-county',    anchor: 'Douglas County wildlife services',    blurb: 'to the northwest' },
      { name: 'Fayette County',    slug: 'fayette-county',    anchor: 'Fayette County wildlife services',    blurb: 'to the east' },
      { name: 'Carroll County',    slug: 'carroll-county',    anchor: 'Carroll County animal removal',       blurb: 'to the west' },
      { name: 'Heard County',      slug: 'heard-county',      anchor: 'Heard County wildlife removal',       blurb: 'to the southwest' },
      { name: 'Meriwether County', slug: 'meriwether-county', anchor: 'Wildlife removal in Meriwether County', blurb: 'to the south' },
    ];

    extendedBody = `
      <h2>Coweta County's Geography Shapes Wildlife Activity</h2>
      <p>Coweta sits at the southwestern edge of metro Atlanta's commuter belt, with the <strong>Chattahoochee River</strong> forming the entire western boundary and <strong>I-85</strong> cutting north-south through the county center. The river corridor sustains a continuous year-round raccoon source population that disperses into adjacent western Coweta subdivisions; tributary creeks (<strong>Whitewater Creek</strong>, <strong>Yellow Jacket Creek</strong>, <strong>Cedar Creek</strong>) reinforce wildlife travel habitat throughout the county.</p>
      <p>Newnan's historic downtown — the central <strong>Newnan square</strong> and the surrounding antebellum and Victorian residences that earned the city the local nickname "<strong>City of Homes</strong>" — has one of metro Atlanta's highest concentrations of pre-1860 substantially-built housing. The pre-1900 <strong>Senoia historic district</strong> in the eastern part of the county (used as a filming location for <em>The Walking Dead</em>) provides similar pre-1900 brick storefront and worker housing. The combination of these two historic cores plus 1990s-2010s I-85 corridor subdivision growth produces metro Atlanta's widest residential wildlife-pressure profile range in a southern county.</p>

      <h2>Wildlife Species Present in Coweta County</h2>
      <p>Coweta residents most frequently call about animals that have moved from the Chattahoochee corridor or the Whitewater/Yellow Jacket Creek tributary system into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along the Chattahoochee corridor; female raccoons whelp in Newnan "City of Homes" antebellum-era masonry chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the county's mature canopy; <strong>Southern flying squirrels</strong> in older Newnan and Senoia historic-district housing</li>
        <li><strong>Roof rats</strong> — establishing in southern Coweta subdivisions and along the I-85 corridor as the species expands northward</li>
        <li><strong>Norway rats</strong> — concentrated in pre-1860 Newnan historic-square commercial blocks and pre-1900 Senoia historic-downtown</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1860 Newnan "City of Homes" antebellum chimneys (some 30-50+ years of continuous occupation) and pre-1900 Senoia historic brick storefronts</li>
        <li><strong>Evening bats</strong> in older Newnan and Senoia housing</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> across residential and rural-edge areas</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Chattahoochee corridor</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Coweta Job Mix</h2>
      <p>Several patterns in Coweta's call volume are distinctive enough to call out:</p>

      <h3>Newnan "City of Homes" antebellum and Victorian multi-entry-point work</h3>
      <p>Newnan's historic-downtown housing has structural features — original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, original wood soffits, pre-modern gable louvers without screen backing — that produce 4-5+ raccoon, bat, and squirrel entry points per property. Custom-fabricated stainless-steel chimney caps for pre-1860 chimneys are typical scope items, and licensed-electrician follow-up is required where chewed wiring is found on the older Romex.</p>

      <h3>Senoia pre-1900 historic district bat and Norway rat work</h3>
      <p>The Senoia historic district's pre-1900 brick storefronts and adjacent worker housing host long-established big-brown-bat colonies and persistent Norway rat populations. The historic-district housing-and-commercial mix produces the same multi-decade colony profile as Newnan's downtown core.</p>

      <h3>I-85 corridor roof-rat establishment</h3>
      <p>Southern Coweta subdivisions along the I-85 corridor (toward the Cobb and Fulton boundaries) are at the leading edge of roof rat range expansion as the species moves north along I-85. Properties along the corridor are seeing roof-rat establishment in 1990s-2010s subdivision construction.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Coweta County rabies-vector exposure runs through the <strong>Coweta County Health Department</strong>; <strong>Coweta County Animal Control</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 4</strong> (Fort Valley office) for southern Coweta and Region 1 for the northern portions. Federal protections apply to bats during maternity periods (May-August exclusion restrictions) and all migratory birds.`;

    faqs = [
      {
        q: 'What wildlife is most common in Coweta County, Georgia?',
        a: 'In residential calls across Coweta County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Pre-1860 Newnan "City of Homes" antebellum and Victorian housing hosts long-established big-brown-bat colonies in original masonry chimneys. Roof rats are establishing in southern Coweta subdivisions along the I-85 corridor; Norway rats remain dominant in Newnan and Senoia historic-downtown commercial blocks. Snake calls concentrate along the Chattahoochee corridor.'
      },
      {
        q: 'Why is Newnan called the "City of Homes"?',
        a: "Newnan has one of metro Atlanta's highest concentrations of pre-1860 substantially-built housing — antebellum and Victorian residences clustered around the central courthouse square and along the surrounding streets. The historic-district housing density is unusual in metro Atlanta, and the structural features of pre-1860 housing (original masonry chimneys, hand-laid brick foundations, original wood soffits, pre-modern gable louvers) make Newnan a wildlife-pressure pocket that's closer to Marietta or Roswell historic district patterns than to typical Coweta suburban housing."
      },
      {
        q: 'How old are the bat colonies in Newnan historic homes?',
        a: 'Newnan "City of Homes" antebellum-era chimney colonies are routinely 30-50+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. Senoia historic-district colonies span similar timeframes. Long-established colonies produce inches of accumulated guano, requiring HEPA-equipped decontamination.'
      },
      {
        q: 'Are roof rats new to Coweta County?',
        a: 'Relatively. Roof rats moved up the I-85 corridor from peninsular Florida during the 2010s and are now establishing in southern Coweta subdivisions. Properties here are seeing roof-rat presence for the first time, often without homeowners recognizing the species — they assume the activity is squirrels or Norway rats. The defining diagnostic is pointed-end half-inch droppings (versus blunt 3/4-inch Norway droppings) and overhead activity in attics and ceiling cavities.'
      },
      {
        q: 'When can I evict raccoons from my Coweta County attic?',
        a: 'Female raccoons in Coweta County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year.'
      },
      {
        q: 'How much does wildlife removal cost in Coweta County?',
        a: 'Pre-1860 Newnan "City of Homes" historic-district raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Newnan and Senoia bat colonies run $2,500-$5,000+ once full guano remediation is included. Suburban roof-rat jobs in southern Coweta subdivisions typically run $400-$900+. Single-animal squirrel trap-and-release at one-entry-point homes is the floor.'
      },
      {
        q: 'Is wildlife removal regulated in Coweta County?',
        a: 'Yes. State-level oversight comes from the Georgia DNR Wildlife Resources Division (Region 4 Fort Valley office for southern Coweta, Region 1 for northern portions), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats during maternity periods and all migratory birds. Coweta County Animal Control handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators.'
      }
    ];

  } else if (countyName === 'Fayette County') {
    blockA = `Fayette County sits in the southern metropolitan Atlanta suburban arc, anchored by the distinctive planned community of Peachtree City and the historic county seat of Fayetteville. With a population of ${county.population.toLocaleString()} residents, Fayette runs from the multiple-reservoir geography of Peachtree City (Lake Peachtree, Lake Kedron, Lake McIntosh) and its 100+ mile golf-cart path network through Fayetteville's older historic-downtown core out to the smaller communities of Tyrone, Brooks, and Woolsey. Established in ${county.established}, the county combines pre-1900 Fayetteville historic housing, the highly distinctive Peachtree City master-planned community pattern (1970s-1990s development around three reservoirs), and mid-century rural housing in Tyrone and southern Fayette.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Fayette's mature canopy. Southern flying squirrels appear with notable frequency in older Fayetteville historic-district housing. Virginia opossums shelter under decks and porches across the older Fayetteville inner-town housing and along the Peachtree City greenspace network. Striped skunks are persistent in the wooded greenspace edges, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the lake-edge properties and along the Whitewater Creek corridor. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Fayette County including ${top4cities}, plus Brooks and Woolsey, and the unincorporated areas across the county. The county's mix of the Peachtree City master-planned community geography (multiple reservoirs, 100+ mile golf-cart path greenspace network), Fayetteville's pre-1900 historic-downtown core, and the smaller mid-century communities — combined with the lake-edge raccoon source populations and the cart-path-corridor wildlife travel network — means contractors here handle a uniquely mixed call profile compared to typical south-metro counties.`;
    metaTitle = `Fayette County Wildlife Removal — Peachtree City, Fayetteville GA`;
    metaDescription = `Licensed wildlife removal in Fayette County, GA — Peachtree City, Fayetteville, Tyrone & Brooks. Lake corridor coverage. Same-day service.`;

    geo = { lat: 33.4115, lon: -84.4940 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Fayette_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Fulton County',  slug: 'fulton-county',  anchor: 'Fulton County wildlife removal',      blurb: 'directly to the north' },
      { name: 'Clayton County', slug: 'clayton-county', anchor: 'Clayton County wildlife services',    blurb: 'to the northeast' },
      { name: 'Henry County',   slug: 'henry-county',   anchor: 'Henry County animal removal',         blurb: 'to the east' },
      { name: 'Spalding County',slug: 'spalding-county',anchor: 'Spalding County wildlife removal',    blurb: 'to the south' },
      { name: 'Coweta County',  slug: 'coweta-county',  anchor: 'Wildlife removal in Coweta County',   blurb: 'to the west' },
    ];

    extendedBody = `
      <h2>Fayette County's Distinctive Geography Shapes Wildlife Activity</h2>
      <p>Fayette has metro Atlanta's most distinctive planned-community geography. <strong>Peachtree City</strong> — incorporated in 1959 and developed as a master-planned community through the 1970s-1990s — has three reservoirs (<strong>Lake Peachtree</strong>, <strong>Lake Kedron</strong>, <strong>Lake McIntosh</strong>) integrated into the residential pattern, plus a famous <strong>100+ mile golf-cart path network</strong> that cuts through preserved greenspace connecting most of the city's homes to the lakes. From a wildlife perspective, the cart-path system effectively functions as a continuous wildlife travel corridor — raccoons, bats, squirrels, and roof rats all use the connected canopy and overhead utility lines along the paths to move between properties without ground contact.</p>\n      <p>Beyond Peachtree City, <strong>Fayetteville</strong> (the county seat) has a pre-1900 historic-downtown core around the Fayette County Courthouse, with surrounding historic housing that hosts long-established big-brown-bat colonies. The smaller communities of Tyrone, Brooks, and Woolsey have a mid-century rural-suburban housing profile.</p>

      <h2>Wildlife Species Present in Fayette County</h2>
      <p>Fayette residents most frequently call about animals that have moved from the Peachtree City lake corridors, the Whitewater Creek system, or the Fayetteville historic district into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along Lake Peachtree, Lake Kedron, and Lake McIntosh shorelines; year-round protein subsidy from shoreline foraging produces 15-25+ lb adults common in lakefront properties</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the county; <strong>Southern flying squirrels</strong> in older Fayetteville historic-district housing and along the Peachtree City cart-path greenspace</li>
        <li><strong>Roof rats</strong> — dominant species in Peachtree City's now-mature 1970s-1990s subdivision construction; the cart-path canopy plus overhead utility infrastructure provides ideal connectivity</li>
        <li><strong>Norway rats</strong> — concentrated in pre-1900 Fayetteville historic-downtown commercial blocks</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1900 Fayetteville historic-downtown housing; multi-decade colonies common</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> across residential and rural-edge areas</li>
        <li><strong>White-tailed deer</strong> at exceptional densities throughout Peachtree City because of the preserved greenspace and limited deer hunting</li>
        <li><strong>Urban coyotes</strong> firmly established in the Peachtree City greenspace network</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the lake corridors</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Fayette Job Mix</h2>
      <p>Several patterns in Fayette's call volume are distinctive enough to call out:</p>

      <h3>Peachtree City lake-corridor raccoon and roof-rat work</h3>
      <p>The three Peachtree City reservoirs (Lake Peachtree, Lake Kedron, Lake McIntosh) sustain dense year-round raccoon source populations along the lakeshore forest. Lake-adjacent properties take continuous fall dispersal pressure during the September-November window. The same lakefront construction features that support raccoons (boathouses, screened porches, dock-side outbuildings) also host bat colonies and roof-rat populations.</p>

      <h3>Cart-path greenspace as a wildlife travel corridor</h3>
      <p>Peachtree City's 100+ miles of golf-cart paths cut through preserved greenspace connecting the city's residential subdivisions to the lakes. From a wildlife perspective, this greenspace network functions as a continuous travel corridor — roof rats, raccoons, opossums, and skunks all use the connected canopy and overhead utility lines to move between properties without ground contact. Neighbor-to-neighbor reinfestation along the cart-path corridor is the defining Peachtree City rat-call pattern.</p>

      <h3>Pre-1900 Fayetteville historic-downtown bat colonies</h3>
      <p>The pre-1900 Fayetteville historic-downtown housing around the Fayette County Courthouse hosts long-established big-brown-bat colonies, with many spanning 30-50+ years of continuous occupation in original masonry chimneys and pre-modern gable louvers.</p>

      <h3>Peachtree City white-tailed deer overpopulation</h3>
      <p>The combination of preserved greenspace, the cart-path network providing safe nighttime browsing routes, and limited deer hunting in the master-planned community has produced exceptional white-tailed deer densities in Peachtree City. Most management is non-lethal — habitat modification, deterrent fencing, fertility control studies — though USDA permits for population reduction are issued in some cases.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Fayette County rabies-vector exposure runs through the <strong>Fayette County Department of Public Health</strong>; <strong>Fayette County Animal Control</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 4</strong> (Fort Valley office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions) and all migratory birds.`;

    faqs = [
      {
        q: 'What wildlife is most common in Fayette County, Georgia?',
        a: "In residential calls across Fayette County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Peachtree City's lake corridors (Lake Peachtree, Lake Kedron, Lake McIntosh) sustain dense raccoon and bat populations. Roof rats dominate Peachtree City's 1970s-1990s subdivision construction. White-tailed deer reach exceptional densities throughout Peachtree City because of the preserved greenspace. Pre-1900 Fayetteville historic-downtown housing hosts long-established big-brown-bat colonies."
      },
      {
        q: 'Why is wildlife pressure so high in Peachtree City?',
        a: 'Three reasons. First, the three reservoirs (Lake Peachtree, Lake Kedron, Lake McIntosh) sustain dense year-round source populations along the lakeshore forest. Second, the 100+ mile golf-cart path network cuts through preserved greenspace and effectively functions as a continuous wildlife travel corridor — roof rats, raccoons, opossums, and skunks use the connected canopy and overhead utility lines to move between properties without ground contact. Third, the master-planned community design has limited deer hunting and produces exceptional white-tailed deer densities.'
      },
      {
        q: 'How old are the bat colonies in Fayetteville historic homes?',
        a: 'Pre-1900 Fayetteville historic-downtown chimney colonies are routinely 30-50+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. The first noticeable sign is typically guano accumulation on siding below an entry point, a single bat appearing in living space, or summer-time odor from the attic.'
      },
      {
        q: 'Are raccoons more common on Peachtree City lake properties?',
        a: 'Yes, measurably. Lake Peachtree, Lake Kedron, and Lake McIntosh shoreline forests sustain dense year-round raccoon source populations, and lake-adjacent properties take continuous pressure from this source. Year-round protein subsidy from shoreline foraging produces heavier-than-typical adult raccoons (15-25+ lbs). Female raccoons specifically select lakefront attics over natural den sites during spring whelping. Properties with boathouses, screened porches, and dock-attached structures see raccoon presence even when the main house is well sealed.'
      },
      {
        q: 'When can I evict raccoons from my Fayette County attic?',
        a: 'Female raccoons in Fayette County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year.'
      },
      {
        q: 'Are coyotes a problem in Peachtree City?',
        a: 'Yes — urban coyotes are now firmly established in the Peachtree City greenspace network. The combination of preserved greenspace, the cart-path corridor system, and the limited deer hunting that has produced exceptional white-tailed deer densities has also produced ideal coyote habitat. Most calls are driven by missing cats, daytime sightings near the cart paths, or den activity in stormwater easements. Resolutions typically combine hazing, removing food sources, and disrupting den sites.'
      },
      {
        q: 'How much does wildlife removal cost in Fayette County?',
        a: 'Pricing varies by species and exclusion scope. Pre-1900 Fayetteville historic-downtown raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Fayetteville bat colonies run $2,500-$5,000+ once full guano remediation is included. Peachtree City lakefront properties with multi-structure colonies (main house plus boathouse) frequently run $3,000-$6,000+. Suburban Peachtree City roof-rat jobs typically run $400-$1,000+.'
      },
      {
        q: 'Is wildlife removal regulated in Fayette County?',
        a: 'Yes. State-level oversight comes from the Georgia DNR Wildlife Resources Division (Region 4, Fort Valley office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats during maternity periods (May-August exclusion restrictions) and all migratory birds (Canada geese, owls, hawks, woodpeckers). Fayette County Animal Control handles domestic-animal calls but does not respond to most nuisance wildlife.'
      }
    ];

  } else if (countyName === 'Gwinnett County') {
    blockA = `Gwinnett County is the second-most populous county in Georgia at ${county.population.toLocaleString()} residents and the geographic center of metro Atlanta's eastern arc. The county runs from <strong>Lake Lanier</strong> on the northern boundary down through the major suburban cities of Sugar Hill, Suwanee, Duluth, Lawrenceville (the county seat), and Peachtree Corners to Snellville and Norcross at the southern edges. The <strong>Yellow River</strong> cuts diagonally through the county center, the <strong>Chattahoochee River</strong> forms the western boundary, and <strong>Buford Dam</strong> at the southern end of Lake Lanier is one of the more important wildlife-corridor anchors in north Georgia. Established in ${county.established}, Gwinnett combines the pre-1900 Lawrenceville historic-square housing, the 1870-established Norcross historic-downtown, mid-century post-war ranches, and the massive 1980s-2010s subdivision growth that transformed the county into one of metro Atlanta's largest residential markets.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Gwinnett's mature canopy. Southern flying squirrels appear with notable frequency in older Lawrenceville and Norcross historic-district housing. Virginia opossums shelter under decks and porches across the older inner-town housing stock and mid-century post-war ranches. Striped skunks are persistent under sheds and crawl spaces, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate along the Yellow River corridor, the Chattahoochee corridor, and the Buford Highway commercial-residential transition zones. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Gwinnett County including ${top4cities}, plus Sugar Hill, Suwanee, Norcross, Lilburn, Dacula, Grayson, Berkeley Lake, Loganville, and Auburn. The county's mix of pre-1900 Lawrenceville historic-square housing, 1870-established Norcross historic-downtown, mid-century post-war ranch housing, and the 1980s-2010s tech-corridor and growth-era subdivisions — combined with the Lake Lanier and Yellow River source populations and the Buford Highway commercial corridor's restaurant ecology — means contractors here handle the metro's most diverse residential wildlife call profile.`;
    metaTitle = `Gwinnett County Wildlife Removal — Lawrenceville, Duluth GA`;
    metaDescription = `Licensed wildlife removal in Gwinnett County, GA — Lawrenceville, Duluth, Peachtree Corners, Sugar Hill, Suwanee & Snellville. Same-day humane service.`;

    geo = { lat: 33.9598, lon: -84.0231 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Gwinnett_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Fulton County',   slug: 'fulton-county',   anchor: 'Fulton County wildlife removal',      blurb: 'directly to the west' },
      { name: 'DeKalb County',   slug: 'dekalb-county',   anchor: 'DeKalb County wildlife services',     blurb: 'to the southwest' },
      { name: 'Forsyth County',  slug: 'forsyth-county',  anchor: 'Forsyth County animal removal',       blurb: 'to the north, sharing Lake Lanier' },
      { name: 'Hall County',     slug: 'hall-county',     anchor: 'Hall County wildlife removal',        blurb: 'to the north, sharing Lake Lanier' },
      { name: 'Walton County',   slug: 'walton-county',   anchor: 'Wildlife removal in Walton County',   blurb: 'to the southeast' },
    ];

    extendedBody = `
      <h2>Gwinnett County's Geography Shapes Wildlife Activity</h2>
      <p>Gwinnett's geography combines three major water-corridor source populations with the densest restaurant-corridor commercial ecology in metro Atlanta. <strong>Lake Lanier</strong> on the northern boundary (with Buford Dam at the southern end of the lake) sustains a substantial year-round shoreline raccoon and bat source population. The <strong>Chattahoochee River</strong> forms the western boundary, with the <strong>Chattahoochee River National Recreation Area's Jones Bridge and Holcomb Bridge units</strong> directly on the Gwinnett-Fulton boundary. The <strong>Yellow River</strong> cuts diagonally through the county center, and tributary creeks (<strong>Suwanee Creek</strong>, <strong>Big Haynes Creek</strong>, the north-Gwinnett <strong>Sweetwater Creek</strong>) reinforce wildlife travel habitat throughout the county.</p>
      <p>The <strong>Buford Highway corridor</strong> running through the southwestern portion of the county is one of the most ethnically diverse restaurant rows in the southeast — Korean, Vietnamese, Mexican, Chinese, Indian, Ethiopian, and Latin American restaurants serving the broader Gwinnett population. The corridor's continuous canopy and dumpster ecology sustain year-round Norway rat populations at densities significantly above the suburban-Georgia average. Gwinnett's residential housing range — pre-1900 Lawrenceville historic-square housing, 1870-established Norcross historic-downtown, mid-century post-war ranches, and the 1980s-2010s tech-corridor subdivisions — produces metro Atlanta's most diverse residential wildlife pressure profile.</p>

      <h2>Wildlife Species Present in Gwinnett County</h2>
      <p>Gwinnett residents most frequently call about animals that have moved from the Lake Lanier shoreline, the Yellow River corridor, the Chattahoochee corridor, or the Buford Highway commercial ecology into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along Lake Lanier and the Chattahoochee corridor; female raccoons whelp in Lawrenceville historic-square chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across the entire county; <strong>Southern flying squirrels</strong> in older Lawrenceville and Norcross historic-district housing</li>
        <li><strong>Roof rats</strong> — dominant species in suburban Sugar Hill, Suwanee, Peachtree Corners, Dacula, and most of Duluth; entered the metro via I-85 during the 2000s-2010s</li>
        <li><strong>Norway rats</strong> — highest density along the Buford Highway corridor; also concentrated in pre-1900 Lawrenceville historic-square commercial blocks and 1870-established Norcross historic-downtown</li>
        <li><strong>Big brown bats</strong> — long-established colonies in pre-1900 Lawrenceville historic-square housing and 1870 Norcross historic-downtown; many spanning 30-50+ years</li>
        <li><strong>Evening bats</strong> in older Lawrenceville and Norcross housing</li>
        <li><strong>Tricolored bats</strong> (federally proposed for listing) along the Lake Lanier shoreline and the Chattahoochee corridor</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> across residential and rural-edge areas</li>
        <li><strong>Urban coyotes</strong> increasingly common in older inner-Norcross and Lawrenceville blocks</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along the Yellow River and Chattahoochee corridors</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Gwinnett Job Mix</h2>
      <p>Several patterns in Gwinnett's call volume are distinctive enough to call out:</p>

      <h3>Buford Highway corridor Norway rat ecology</h3>
      <p>The Buford Highway corridor running through Norcross, Doraville (DeKalb), and Duluth's southern edge is one of the densest restaurant-and-commercial corridors in the southeast. Year-round Norway rat populations in restaurant dumpster ecology behind Korean, Vietnamese, Mexican, Chinese, Indian, Ethiopian, and Latin American restaurants disperse into adjacent residential blocks within a quarter-mile of the corridor. BC corridor-adjacent properties often need expanded-perimeter exclusion plans rather than standard single-property treatment.</p>

      <h3>Pre-1900 Lawrenceville historic-square multi-decade bat colonies</h3>
      <p>The Lawrenceville historic-square area around the original Gwinnett Historic Courthouse hosts long-established big-brown-bat maternity colonies in pre-1900 housing — many spanning 30-50+ years of continuous occupation. Original masonry chimneys without modern caps, pre-modern gable louvers, original wood soffits, and original lath-and-plaster wall framing voids all support continuous colony occupation. Long-established colonies produce inches of accumulated guano.</p>

      <h3>1870-established Norcross historic-downtown bat and Norway rat work</h3>
      <p>Norcross was established in 1870 as a railroad town, and the surviving pre-1880 housing along Brunswick Avenue and the surrounding original commercial-and-housing complex hosts both multi-decade big-brown-bat colonies and persistent Norway rat populations. Hand-laid brick foundations with pointing failures, original masonry foundation vents without modern hardware-cloth backing, and the connected canopy across the historic district all support continuous wildlife occupation.</p>

      <h3>Lake Lanier shoreline source-population pressure</h3>
      <p>Lake Lanier's wooded shoreline forest sustains a substantial regional source population that disperses south into Sugar Hill, Suwanee, and Buford properties throughout the active season. Year-round protein subsidy from shoreline foraging produces heavier-than-typical adult raccoons in lake-adjacent properties. Tricolored bats (federally proposed for listing) appear along the lake shoreline with notable regularity.</p>

      <h3>Suburban Gwinnett roof-rat establishment</h3>
      <p>Sugar Hill, Suwanee, Peachtree Corners, Dacula, and most of Duluth saw their major subdivision growth during exactly the period when roof rats moved up the I-85 corridor from peninsular Florida (2000s-2010s). The result is now-mature subdivision canopy plus overhead utility infrastructure providing the connectivity roof rats need. Neighbor-to-neighbor reinfestation via overhead utility runs is the defining suburban Gwinnett rat-call pattern.</p>

      <h2>Federally Protected Species in Gwinnett's Watersheds</h2>
      <p>The federally proposed-for-listing <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) appears along the Lake Lanier shoreline and the Chattahoochee corridor with notable regularity; any encounter requires careful protocol because of the federal status. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act; they appear along Lake Lanier and the Chattahoochee occasionally. <strong>Migratory birds</strong> including Canada geese, hawks, owls, and woodpeckers are protected under the Migratory Bird Treaty Act.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Gwinnett County rabies-vector exposure runs through the <strong>Gwinnett County Health Department</strong>; <strong>Gwinnett County Animal Welfare and Enforcement</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 2</strong> (Gainesville office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions), all migratory birds, and the federally proposed tricolored bat.`;

    faqs = [
      {
        q: 'What wildlife is most common in Gwinnett County, Georgia?',
        a: 'Gwinnett has the metro\'s most diverse residential wildlife profile because of the Buford Highway corridor commercial ecology, the Lake Lanier shoreline source population, and the wide housing-era range. Norway rats are the dominant species along Buford Highway, in the pre-1900 Lawrenceville historic-square commercial blocks, and in the 1870-established Norcross historic-downtown. Roof rats dominate suburban Sugar Hill, Suwanee, Peachtree Corners, Dacula, and most of Duluth. Big brown bat colonies are long-established in pre-1900 Lawrenceville and Norcross historic-district housing (30-50+ years). Eastern gray squirrels are constant across the county. Tricolored bats appear along Lake Lanier and the Chattahoochee corridor.'
      },
      {
        q: 'Is the Buford Highway corridor making rat problems worse for nearby Gwinnett residents?',
        a: 'Yes, demonstrably for properties within about a quarter-mile of the corridor. Buford Highway\'s restaurant density (Korean, Vietnamese, Mexican, Chinese, Indian, Ethiopian, and Latin American restaurants) sustains year-round Norway rat populations in dumpster ecology behind the restaurants. The corridor\'s continuous travel route between adjacent residential blocks means populations spread laterally even when individual properties are sealed. Properties along the corridor often need expanded-perimeter exclusion plans rather than standard single-property treatment.'
      },
      {
        q: 'How old are bat colonies in Lawrenceville and Norcross historic homes?',
        a: 'Lawrenceville historic-square pre-1900 chimney colonies and Norcross historic-downtown 1870-established commercial-and-housing complex colonies are routinely 30-50+ years old by the time homeowners first notice activity. Big brown bat daughters return to their natal roosts to whelp, so colony memory is multigenerational. The first noticeable sign is typically guano accumulation on siding below an entry point or a single bat appearing in living space. Long-established colonies produce inches of accumulated guano, requiring HEPA-equipped decontamination.'
      },
      {
        q: 'Why do roof rats keep returning to my Gwinnett home?',
        a: 'Suburban Gwinnett\'s continuous mature canopy plus overhead utility infrastructure means roof rats from neighboring properties travel along overhead utility runs without ground contact and replace any rats killed in DIY trapping within weeks. Same-era 1990s-2010s subdivision construction in Sugar Hill, Suwanee, Peachtree Corners, and Dacula means failure modes (gable-vent screens, attic-fan housings, builder-grade chimney chase caps) appear simultaneously across blocks. Durable resolution requires structural exclusion combined with trapping — and sometimes coordinated treatment with adjacent properties for connected-canopy neighborhoods.'
      },
      {
        q: 'Are raccoons more common around Lake Lanier?',
        a: 'Yes — Lake Lanier\'s wooded shoreline forest sustains one of the densest year-round raccoon source populations in north Georgia. Sugar Hill, Suwanee, and Buford properties within a mile of the lake take continuous fall dispersal pressure during the September-November window. Year-round protein subsidy from shoreline foraging produces heavier-than-typical adult raccoons. Female raccoons specifically select lakefront residential attics over natural den sites because residential structures provide better climate stability than tree-cavity dens along an actively-used corridor.'
      },
      {
        q: 'When can I evict raccoons from my Gwinnett County attic?',
        a: 'Female raccoons in Gwinnett County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year. Lawrenceville historic-square pre-1900 homes especially require careful timing because the lath-and-plaster construction makes kit-recovery particularly difficult.'
      },
      {
        q: 'How much does wildlife removal cost in Gwinnett County?',
        a: 'Pricing varies by species and exclusion scope. Pre-1900 Lawrenceville historic-square and Norcross historic-downtown raccoon jobs run $700-$1,800+ because of multi-entry-point profiles. Long-established Lawrenceville and Norcross bat colonies run $2,500-$5,000+ once full guano remediation is included. Buford Highway-adjacent Norway rat work with expanded-perimeter exclusion runs $1,500-$3,000+. Suburban roof-rat jobs in Sugar Hill, Suwanee, Peachtree Corners, and Dacula typically run $400-$1,000+. Single-animal squirrel trap-and-release at one-entry-point homes is the floor.'
      },
      {
        q: 'Are there protected species in Gwinnett County I should be aware of?',
        a: 'Yes. The federally proposed tricolored bat (Perimyotis subflavus) appears along Lake Lanier and the Chattahoochee corridor; any encounter requires careful protocol. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act and appear occasionally along Lake Lanier. All bats are protected by Georgia DNR regulations during maternity season (May-August). Migratory birds (Canada geese, owls, hawks, woodpeckers) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];

  } else if (countyName === 'DeKalb County') {
    blockA = `DeKalb County sits on the eastern half of the Atlanta metro and shares the city of Atlanta itself with Fulton County. With a population of ${county.population.toLocaleString()}, DeKalb runs from Brookhaven and Dunwoody on the northern Perimeter down through the historic Decatur and Druid Hills core, out to the established 1960s-1980s suburbs of Tucker and Stone Mountain, and into the newer 1990s-2010s subdivisions of Stonecrest and Lithonia in the southeast. Established in ${county.established} and named for Revolutionary War general Baron Johann de Kalb, the county combines metro Atlanta's densest concentration of pre-WWII intown housing — including the Olmsted-designed Druid Hills district and the 1920s craftsman-bungalow neighborhoods of Decatur, Oakhurst, Avondale Estates, Candler Park, Kirkwood, and East Atlanta — with the granite-outcrop habitat of Stone Mountain Park and the Davidson-Arabia Mountain National Heritage Area on the eastern and southern edges.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across the century-old Olmsted canopy in Druid Hills and Decatur, with twin breeding-cycle peaks in February-March and August-September driving twin call peaks. Southern flying squirrels are a notably well-established secondary population in the older attic spaces through Druid Hills, Decatur, Avondale Estates, Candler Park, and Kirkwood — and homeowners frequently don't know the colonies are there until a contractor's inspection finds them. Big brown bat maternity colonies routinely form in the pre-WWII brick-and-frame housing stock around the Decatur historic district, the Druid Hills core, the Avondale Estates English Tudor blocks, and the older Brookhaven sections. Roof rat pressure across intown DeKalb is among the highest in metro Atlanta, driven by restaurant-district food density in Decatur Square, Avondale Estates, East Atlanta Village, and Brookhaven Village. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of DeKalb County including ${top4cities}, plus Doraville, Clarkston, Avondale Estates, Pine Lake, Lithonia, and Stonecrest, and the unincorporated DeKalb portions of Druid Hills, Candler Park, Kirkwood, East Atlanta, and Lake Claire. The county's mix of pre-WWII intown historic housing, mature Olmsted canopy, granite-outcrop habitat at Stone Mountain and Arabia Mountain, and dense restaurant-district food pressure — combined with the year-round wildlife activity that defines metro Atlanta — means contractors here handle a continuous mix of attic exclusion, flying squirrel colony work, big brown bat exclusion, and high-volume roof rat remediation.`;
    metaTitle = `DeKalb County Wildlife Removal — Decatur, Brookhaven, Dunwoody GA`;
    metaDescription = `Licensed wildlife removal in DeKalb County, GA — Decatur, Brookhaven, Dunwoody, Tucker & Stone Mountain. Raccoons, bats, rats, flying squirrels — call for same-day.`;

    geo = { lat: 33.77, lon: -84.23 };
    sameAs = [
      'https://en.wikipedia.org/wiki/DeKalb_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Fulton County',   slug: 'fulton-county',   anchor: 'Wildlife removal in Fulton County',   blurb: 'shares the city of Atlanta along the western boundary' },
      { name: 'Gwinnett County', slug: 'gwinnett-county', anchor: 'Gwinnett County animal services',     blurb: 'directly to the northeast' },
      { name: 'Rockdale County', slug: 'rockdale-county', anchor: 'Rockdale County wildlife services',   blurb: 'to the east, across the Yellow River' },
      { name: 'Henry County',    slug: 'henry-county',    anchor: 'Henry County wildlife removal',       blurb: 'to the southeast' },
      { name: 'Clayton County',  slug: 'clayton-county',  anchor: 'Animal removal in Clayton County',    blurb: 'to the south' },
    ];

    extendedBody = `
      <h2>DeKalb County's Geography Shapes Its Wildlife Activity</h2>
      <p>DeKalb County sits in the rolling Piedmont uplands of the eastern Atlanta metro, anchored on the east by the granite monadnock of <strong>Stone Mountain</strong> (825 feet of exposed granite, the largest exposed granite outcrop in the world) and on the south-southeast by the <strong>Davidson-Arabia Mountain National Heritage Area</strong>, a 2,500-acre granite-outcrop preserve. Between those two granite landmarks runs a residential landscape unlike any other in metro Atlanta — Olmsted-designed neighborhoods from the early 1900s sit directly against 1920s-1940s craftsman bungalows, against 1960s-1980s suburbs ringing Stone Mountain Park, against newer 1990s-2010s subdivisions in Stonecrest and Lithonia. The result is metro Atlanta's most varied housing-era profile, and the wildlife pressure profile varies with it.</p>
      <p>Within or directly bordering the county sit several major public conservation lands: <strong>Stone Mountain Park</strong> (3,200 acres, the most-visited attraction in Georgia), <strong>Davidson-Arabia Mountain National Heritage Area</strong>, <strong>Mason Mill Park</strong> in Decatur, <strong>Lullwater Preserve</strong> at Emory University, the Olmsted-designed <strong>Druid Hills Linear Parks</strong>, and the <strong>Atlanta BeltLine</strong> Eastside trail running through Kirkwood and Lake Claire. The result is a metro Atlanta county where protected habitat sits directly against historic residential blocks, college campuses, and dense restaurant districts — and that interface is what drives DeKalb's residential wildlife removal call volume.</p>

      <h3>Waterways That Move Wildlife Through the County</h3>
      <p>The dominant ecological features running through DeKalb are the <strong>South Fork Peachtree Creek</strong> and <strong>North Fork Peachtree Creek</strong>, which bisect the central county and flow west into the Chattahoochee. The <strong>South River</strong> drains the southern third of the county and ultimately flows into the Ocmulgee. The <strong>Yellow River</strong> forms the eastern boundary with Rockdale County. <strong>Snapfinger Creek</strong>, <strong>Pole Bridge Creek</strong>, and <strong>Stone Mountain Creek</strong> are smaller tributaries that function as residential-edge wildlife corridors. Beavers move through the South River and Snapfinger Creek systems and routinely flood storm-detention infrastructure in the Stonecrest and Lithonia subdivisions. River otters use the lower South River corridor. Around <strong>Stone Mountain Park's</strong> lake and the <strong>Arabia Mountain</strong> ponds, herons, egrets, and migrating waterfowl concentrate seasonally.</p>

      <h2>Wildlife Species Present in DeKalb County</h2>
      <p>DeKalb residents most frequently call about animals that have moved from these natural corridors and granite-outcrop habitats into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> and <strong>Eastern gray squirrels</strong> — the year-round backbone of attic exclusion work countywide</li>
        <li><strong>Southern flying squirrels</strong> — colonial, nocturnal, well-established in the older attic spaces of Druid Hills, Decatur, Avondale Estates, Candler Park, and Kirkwood</li>
        <li><strong>Roof rats</strong> (<em>Rattus rattus</em>) — dominant rodent in intown DeKalb, driven by mature canopy and restaurant-district food density</li>
        <li><strong>Norway rats</strong> (<em>Rattus norvegicus</em>) — heavier in storm-sewer and crawl-space infestations, particularly along the MARTA rail corridor and the South River drainage</li>
        <li><strong>Big brown bats</strong> and <strong>evening bats</strong> — long-established maternity colonies in pre-WWII intown housing</li>
        <li><strong>Tricolored bats</strong> (<em>Perimyotis subflavus</em>, federally proposed for listing) — documented in the Stone Mountain and Arabia Mountain area</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> — armadillos in particular are a rapidly growing problem in the southern subdivisions</li>
        <li><strong>Coyotes</strong> — firmly established in Druid Hills, Decatur, the South Fork Peachtree Creek corridor, and the wooded edges around Stone Mountain Park</li>
        <li><strong>White-tailed deer</strong> — abundant in Stone Mountain Park and the wooded edges of Tucker and Stonecrest</li>
        <li>Snakes — primarily the <strong>eastern rat snake</strong> (frequently mistaken for venomous) and the <strong>northern copperhead</strong>, with copperhead encounters concentrated around Stone Mountain Park, Arabia Mountain, and the Lullwater Preserve area at Emory</li>
      </ul>

      <h2>Common Wildlife Issues That Define the DeKalb Job Mix</h2>
      <p>Several patterns in DeKalb's call volume are distinctive enough to call out:</p>

      <h3>Pre-WWII intown attic exclusion in Decatur, Druid Hills, and Avondale Estates</h3>
      <p>The 1900s-1940s craftsman, Tudor, and Colonial Revival housing stock through Decatur, Druid Hills, Avondale Estates, Oakhurst, Candler Park, and Kirkwood is the highest-density historic residential zone in metro Atlanta and the highest-pressure submarket for raccoon, squirrel, and bat work in DeKalb. Brick chimneys with deteriorated mortar, wood gable vents, original slate or wood-shingle roofs with gaps at flashing, and complex pre-war architectural detail combine to produce entry-point profiles that look nothing like new construction. <strong>Most exclusion jobs in this submarket find 4-6+ entry points</strong>, and structural repair beyond standard sealing is usually required.</p>

      <h3>Flying squirrel colonies in older intown housing</h3>
      <p>Southern flying squirrel (<em>Glaucomys volans</em>) colonies are well-established across the older intown housing through Druid Hills, Decatur, Avondale Estates, Candler Park, and Kirkwood. They're nocturnal and colonial, and homeowners frequently don't know they're there until an inspection finds the colony — or until a fire investigation traces ignition to chewed wiring. Any DeKalb attic inspection should explicitly look for both gray squirrel and flying squirrel sign.</p>

      <h3>Big brown bat maternity colonies in historic chimneys and gable vents</h3>
      <p>Long-established big brown bat colonies of 10-50 individuals are routine in the pre-WWII Decatur, Druid Hills, Brookhaven, and Avondale Estates housing stock — many colonies have been continuous in the same chimney or attic for 20-30+ years. Georgia DNR restricts active exclusion during the maternity period (roughly May through August) to protect non-volant pups, so most exclusion work is scheduled in April or September-October.</p>

      <h3>Roof rat pressure from intown restaurant districts</h3>
      <p><strong>Roof rats</strong> (<em>Rattus rattus</em>) drive most of intown DeKalb's rodent call volume. Restaurant-district concentrations at Decatur Square, Avondale Estates, East Atlanta Village, Brookhaven Village, and the Emory Village commercial node sustain heavy populations that move along mature canopy into adjacent residential blocks. Mixed-species infestations (roof rats in the attic, Norway rats in the basement or crawl space) are routine in older Decatur and Druid Hills properties.</p>

      <h3>Coyote management in Druid Hills, Decatur, and the Peachtree Creek corridor</h3>
      <p>Coyote sightings have become routine across Druid Hills, the Decatur city limits, and the South Fork Peachtree Creek corridor through Lake Claire and Candler Park. Coyotes use the Olmsted-designed park corridors, the BeltLine Eastside trail, and the creek systems as travel routes between intown neighborhoods. Most calls are driven by missing cats, daytime sightings near schools, or den activity in stormwater easements; resolutions typically involve hazing, food-source removal, and den-site disruption rather than lethal control.</p>

      <h2>Federally Protected Species in DeKalb</h2>
      <p>The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>), federally proposed for listing under the Endangered Species Act because of white-nose syndrome impact, is documented in the Stone Mountain and Davidson-Arabia Mountain habitats. The <strong>little brown bat</strong> (<em>Myotis lucifugus</em>) was historically common across DeKalb but has been drastically reduced by white-nose syndrome and is treated as significant on any encounter. <strong>Bald eagles</strong> are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act and occasionally appear along the South River and Stone Mountain Lake. All migratory birds — Canada geese, owls, hawks, woodpeckers — require federal Migratory Bird Treaty Act permits for any active take.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>DeKalb County Animal Services</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, and similar species are referred to private licensed wildlife control operators. The <strong>DeKalb County Board of Health</strong> handles rabies-exposure investigations and coordinates with the Georgia Department of Public Health on potential rabies cases. State-level oversight comes from <strong>Georgia DNR Wildlife Resources Division Region 1</strong> (Armuchee office), which issues the Trapping License and Nuisance Wildlife Control Permit required of commercial operators. Federal protections apply to bats during maternity periods, all migratory birds, and the federally proposed tricolored bat. Every contractor in this directory operating in DeKalb County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in DeKalb County, Georgia?',
        a: 'In residential calls across DeKalb County, eastern gray squirrels, raccoons, big brown bats, roof rats, and Virginia opossums make up the bulk of attic and yard intrusions. Southern flying squirrel colonies are a notable secondary species in the older intown housing through Druid Hills, Decatur, Avondale Estates, Candler Park, and Kirkwood. Snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around Stone Mountain Park, Arabia Mountain, and the Lullwater Preserve area at Emory. Coyotes are firmly established in Druid Hills, Decatur, and the South Fork Peachtree Creek corridor. Larger species — white-tailed deer at Stone Mountain Park, the occasional black bear that wanders through, and alligators along the lower South River — fall under direct Georgia DNR Wildlife Resources Division management rather than the private removal industry.'
      },
      {
        q: 'Why are flying squirrel colonies so common in older Decatur and Druid Hills attics?',
        a: 'Southern flying squirrels (<em>Glaucomys volans</em>) are well-established across the pre-WWII intown housing stock because that era of construction provides exactly the structural conditions they need — accessible attic spaces, mature canopy connecting house to house, and small entry points (a flying squirrel can use a 1-inch gap) that decay over a century of weather exposure. They are nocturnal and colonial, so homeowners frequently don\'t know they\'re there until a contractor inspection finds the colony. Any DeKalb attic inspection should explicitly look for both gray squirrel and flying squirrel sign — finding only one species does not rule out the other in the same attic.'
      },
      {
        q: 'How do I handle a bat in my Decatur or Druid Hills attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Georgia carry rabies risk, are protected by state and federal law during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. DeKalb\'s pre-WWII intown housing — Decatur, Druid Hills, Avondale Estates, Brookhaven historic — is the classic substrate for big brown bat maternity colonies forming in masonry chimneys, wood gable vents, and decayed soffits. Georgia DNR restricts active exclusion during the maternity period (roughly May through August). A licensed contractor will typically schedule work for April or September-October, install one-way exit devices, and seal the structure once the colony is confirmed to have left. Long-established colonies (20-30+ years in the same chimney is not unusual in this submarket) can produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion.'
      },
      {
        q: 'Why is roof rat pressure so heavy in intown DeKalb?',
        a: 'Three things compound. Mature Olmsted canopy through Druid Hills and Decatur provides continuous arboreal travel routes between properties — roof rats travel through trees the way most homeowners imagine squirrels do. Restaurant-district dumpster pressure in Decatur Square, Avondale Estates, East Atlanta Village, and Brookhaven Village provides concentrated food sources. Pre-WWII housing with original soffit construction, decayed gable-vent screening, and accessible attic spaces provides extensive structural entry-point inventory. The combination puts central DeKalb among the highest roof-rat-pressure submarkets in the metro Atlanta area, with mixed-species infestations (roof rats above, Norway rats below) routine in older properties.'
      },
      {
        q: 'Is wildlife removal regulated in DeKalb County?',
        a: 'Yes. Wildlife removal in DeKalb County operates under three layers of regulation. State-level oversight comes from the Georgia Department of Natural Resources, Wildlife Resources Division (Region 1, Armuchee office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers), and the federally proposed tricolored bat documented in the Stone Mountain and Arabia Mountain habitats. DeKalb County Animal Services handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. The DeKalb County Board of Health handles rabies-exposure investigations. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in DeKalb County?',
        a: 'Pricing varies significantly with species and exclusion scope. Pre-WWII Decatur and Druid Hills raccoon work runs $400-$1,200+ because of the multi-entry-point profiles typical in century-old housing. Long-established big brown bat colonies in historic intown chimneys run $1,200-$3,000+ once full guano remediation is included. Mixed-species roof-rat-plus-Norway-rat work in older intown housing runs $800-$2,500+. Flying squirrel colony remediation typically runs $700-$1,800+ because of the larger contaminated insulation footprint. Squirrel and routine raccoon work in newer Stonecrest, Lithonia, and Dunwoody construction runs at the lower end. Estimates are property-specific and free.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in DeKalb?',
        a: 'For most species in the DeKalb area, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular must be scheduled outside the maternity period (May through August); the two legal windows are April and September through mid-October. Squirrel and raccoon exclusion is best handled outside their main denning seasons, though urgent intrusions can be addressed any time of year using one-way doors that allow animals to exit but not return. Rat work and snake calls run year-round. DeKalb\'s mild winters and dense mature canopy keep wildlife active twelve months a year, particularly in the intown core.'
      },
      {
        q: 'Are there protected species in DeKalb County I should be aware of?',
        a: 'Yes. The federally proposed tricolored bat (<em>Perimyotis subflavus</em>) is documented in the Stone Mountain Park and Davidson-Arabia Mountain habitats; any encounter requires careful protocol. The little brown bat (<em>Myotis lucifugus</em>) has been drastically reduced by white-nose syndrome and is treated as significant on any encounter. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by Georgia DNR regulations during maternity season (May-August). Migratory birds (Canada geese, owls, hawks, woodpeckers) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];

  } else if (countyName === 'Douglas County') {
    blockA = `Douglas County sits in the western metropolitan Atlanta suburban arc, about 25 miles west of downtown along the I-20 corridor, with the Chattahoochee River forming its eastern boundary and Sweetwater Creek cutting through the county center. With a population of ${county.population.toLocaleString()} residents, Douglas runs from the I-20 corridor and Douglasville's historic downtown south through Sweetwater Creek State Park to the Carroll County line, and includes Lithia Springs, the Douglas portions of Austell and Villa Rica, plus the smaller Winston and Mount Carmel CDPs. Established in ${county.established}, Douglas is predominantly a middle-class suburban county with housing stock dominated by 1980s-2010s subdivisions, a smaller pre-WWII inventory concentrated in Douglasville's Historic Downtown, and significant wooded acreage anchored by Sweetwater Creek State Park.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Douglas's suburban canopy, with twin breeding-cycle peaks in February-March and August-September. Virginia opossums shelter under decks and porches across the older Historic Downtown Douglasville housing and the 1980s-1990s subdivision stock. Striped skunks are persistent under sheds and crawl spaces in the wooded subdivisions along the Sweetwater corridor, and snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate around the wooded properties along Sweetwater Creek, Annewakee Creek, and the Chattahoochee edge. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Douglas County including ${top4cities}, plus Winston and Mount Carmel and the unincorporated subdivisions across Mirror Lake, Tributary, Chapel Hill, Anneewakee Forest, Stewart Mill Estates, and the New Manchester area. The county's mix of Historic Downtown Douglasville pre-WWII housing, dense 1980s-2010s I-20 corridor subdivisions, the wooded Sweetwater Creek State Park edge, and the Chattahoochee River corridor — combined with the year-round wildlife activity that defines metro Atlanta — means contractors here handle a continuous mix of suburban roof-rat exclusion, raccoon kit-season chimney work, and steady gray squirrel attic intrusions.`;
    metaTitle = `Douglas County Wildlife Removal — Douglasville, Lithia Springs GA`;
    metaDescription = `Licensed wildlife removal in Douglas County, GA — Douglasville, Lithia Springs, Austell, Villa Rica & Winston. Sweetwater Creek coverage. Same-day service.`;

    geo = { lat: 33.7515, lon: -84.7677 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Douglas_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Cobb County',     slug: 'cobb-county',     anchor: 'Cobb County wildlife removal',        blurb: 'directly to the north' },
      { name: 'Fulton County',   slug: 'fulton-county',   anchor: 'Fulton County wildlife services',     blurb: 'to the east, across the Chattahoochee River' },
      { name: 'Carroll County',  slug: 'carroll-county',  anchor: 'Carroll County animal removal',       blurb: 'to the west' },
      { name: 'Coweta County',   slug: 'coweta-county',   anchor: 'Coweta County wildlife removal',      blurb: 'to the south' },
      { name: 'Paulding County', slug: 'paulding-county', anchor: 'Wildlife removal in Paulding County', blurb: 'to the northwest' },
    ];

    extendedBody = `
      <h2>Douglas County's Geography Shapes Wildlife Activity</h2>
      <p>Douglas sits in the rolling Piedmont uplands of west-metro Atlanta, hemmed in by the <strong>Chattahoochee River</strong> along its eastern boundary against Fulton County and traversed by <strong>Sweetwater Creek</strong>, which cuts diagonally through the county on its way to the Chattahoochee. <strong>Sweetwater Creek State Park</strong> — the 2,500+ acre state park surrounding the New Manchester Mill ruins — is the county's signature natural feature and functions as the dominant regional wildlife corridor. Additional creek systems (<strong>Dog River</strong> and <strong>Dog River Reservoir</strong>, <strong>Annewakee Creek</strong>, and <strong>Bear Creek</strong>) reinforce wildlife travel routes throughout the county.</p>
      <p>The <strong>I-20 corridor</strong> bisects the county east-to-west and drives the residential-development pattern: 1980s-2010s subdivisions cluster along the corridor between Lithia Springs and the Carroll County line, with the Mirror Lake, Tributary, Chapel Hill, and Anneewakee Forest neighborhoods filling the spaces between Sweetwater Creek State Park and the Chattahoochee. Douglasville's Historic Downtown anchors the older housing stock — the only substantial pre-WWII inventory in the county — while Stewart Mill Estates, New Manchester, and the smaller CDPs of Winston and Mount Carmel round out the residential landscape.</p>

      <h2>Wildlife Species Present in Douglas County</h2>
      <p>Douglas residents most frequently call about animals that have moved from the Sweetwater Creek corridor, the Chattahoochee edge, or the wooded subdivision interiors into residential structures:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — heaviest densities along Sweetwater Creek and the Chattahoochee corridor; female raccoons whelp in suburban attics and the older Historic Downtown chimneys February through April every year</li>
        <li><strong>Eastern gray squirrels</strong> — constant across Douglas's mature suburban canopy, with twin breeding-cycle peaks (February-March, August-September)</li>
        <li><strong>Roof rats</strong> — establishing in 2000s-era I-20 corridor subdivisions; younger establishment than Fulton because of less commercial density</li>
        <li><strong>Norway rats</strong> — concentrated in the older Historic Downtown Douglasville commercial blocks and around aging municipal infrastructure in Lithia Springs</li>
        <li><strong>Big brown bats</strong> — colonies in pre-WWII Historic Downtown Douglasville chimneys; smaller-colony presence in 1990s-era housing chimney chases</li>
        <li><strong>Evening bats</strong> in older Historic Downtown housing</li>
        <li><strong>Tricolored bats</strong> (federally proposed for listing) along the Chattahoochee corridor</li>
        <li><strong>Virginia opossums</strong>, <strong>striped skunks</strong>, <strong>armadillos</strong> (encroaching from Carroll County), <strong>groundhogs</strong></li>
        <li><strong>Coyotes</strong> — firmly established along Sweetwater Creek and the Chattahoochee corridor; routine across the county</li>
        <li>Snakes encountered residentially are dominated by the <strong>eastern rat snake</strong> with the occasional <strong>northern copperhead</strong>; <strong>brown watersnakes</strong> along Sweetwater Creek and the Chattahoochee</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Douglas Job Mix</h2>
      <p>Several patterns in Douglas's call volume are distinctive enough to call out:</p>

      <h3>Sweetwater Creek State Park edge raccoon and opossum dispersal</h3>
      <p>The 2,500+ acre Sweetwater Creek State Park sustains one of west-metro Atlanta's largest residential wildlife source populations. The Mirror Lake, Tributary, and New Manchester subdivisions adjacent to the park boundary take continuous fall dispersal pressure (September-November) and steady year-round raccoon and opossum activity. Properties within a half-mile of the park boundary frequently need wider-perimeter exclusion than typical Douglas suburban work.</p>

      <h3>I-20 corridor 2000s-subdivision roof rat establishment</h3>
      <p>The 1990s-2010s subdivision growth along I-20 between Lithia Springs and the Carroll County line occurred during exactly the period when roof rats moved up the I-20 and I-285 corridors from peninsular Florida and metro Atlanta. The result is now-mature subdivision canopy connected by overhead utility runs — exactly the infrastructure roof rats need. Establishment here is younger than Fulton's, but the trajectory is similar: ceiling-cavity activity through soffit-corner chew-throughs and chase-cap gaps.</p>

      <h3>Historic Downtown Douglasville pre-WWII bat and raccoon work</h3>
      <p>The pre-WWII housing concentrated in Historic Downtown Douglasville — the only substantial pre-1940 inventory in Douglas — produces a small but distinct submarket of multi-entry historic-attic work. Original masonry chimneys, hand-laid brick foundations, and original wood soffits all support multi-decade raccoon and bat use. The historic-downtown block is far smaller than Marietta or Cartersville's, but the structural patterns match.</p>

      <h3>Coyote management along Sweetwater and the Chattahoochee</h3>
      <p>Coyote sightings are now routine in subdivisions backing up to Sweetwater Creek State Park, the Annewakee Creek corridor, and the Chattahoochee edge. Most calls are driven by missing cats, daytime sightings near schools in Mirror Lake and Chapel Hill, and den activity in stormwater easements. Resolutions typically combine hazing, food-source removal, and den-site disturbance.</p>

      <h2>Federally Protected Species in Douglas's Watersheds</h2>
      <p>The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing under the Endangered Species Act and appears along the Chattahoochee corridor; any encounter requires careful protocol. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act and occasionally appear along the Chattahoochee. <strong>Migratory birds</strong> including hawks, owls, and woodpeckers are protected under the Migratory Bird Treaty Act and require federal permits for any active take.</p>

      <h2>Local Authorities and Regulations</h2>
      <p>Public-health authority for Douglas County rabies-vector exposure runs through the <strong>West Central Health District</strong>; <strong>Douglas County Animal Services</strong> handles domestic-animal complaints but does not respond to most nuisance wildlife. Sweetwater Creek State Park is administered by the <strong>Georgia State Parks division of Georgia DNR</strong>, and any wildlife-related work within the park boundary coordinates through that authority. Commercial wildlife removal in Georgia operates under <strong>Georgia DNR Wildlife Resources Division Region 1</strong> (Armuchee office). Federal protections apply to bats during maternity periods (May-August exclusion restrictions), all migratory birds, and the federally proposed tricolored bat. Every contractor in this directory operating in Douglas County holds the applicable state and federal credentials.`;

    faqs = [
      {
        q: 'What wildlife is most common in Douglas County, Georgia?',
        a: 'In residential calls across Douglas County, eastern gray squirrels, raccoons, Virginia opossums, and big brown bats make up the bulk of attic and yard intrusions. Roof rats are establishing in the 2000s-era I-20 corridor subdivisions; Norway rats remain concentrated in the older Historic Downtown Douglasville commercial blocks. Coyotes are firmly established along the Sweetwater Creek and Chattahoochee corridors. Armadillos are encroaching from Carroll County and now turn up routinely in western Douglas yards. Snake calls — primarily eastern rat snakes and the occasional copperhead — concentrate along Sweetwater Creek, Annewakee Creek, and the Chattahoochee edge.'
      },
      {
        q: 'Why do Sweetwater Creek State Park properties see heavier wildlife pressure?',
        a: 'The 2,500+ acre Sweetwater Creek State Park sustains one of west-metro Atlanta\'s largest residential wildlife source populations — raccoons, opossums, gray squirrels, bats, skunks, and snakes all use the park\'s wooded watershed as continuous habitat. Adjacent Mirror Lake, Tributary, and New Manchester subdivisions take continuous fall dispersal pressure (September-November) and steady year-round activity. Properties within a half-mile of the park boundary frequently need wider-perimeter exclusion plans rather than standard single-property treatment because the surrounding source population fills any sealed entry point within weeks.'
      },
      {
        q: 'Is roof rat pressure new to Douglas County?',
        a: 'Relatively. Roof rats moved up the I-20 and I-285 corridors during the 2000s-2010s and are now establishing in the I-20 corridor subdivisions between Lithia Springs and the Carroll County line. Establishment here is younger than in Fulton or Cobb because Douglas has less commercial-corridor density to sustain mature populations. Properties are seeing roof rat presence for the first time, often without homeowners recognizing the species — they assume the activity is squirrels. Diagnostic: pointed half-inch droppings (not blunt 3/4-inch Norway droppings) and overhead activity in attics and ceiling cavities.'
      },
      {
        q: 'When can I evict raccoons from my Douglas County attic?',
        a: 'Female raccoons in Douglas County whelp late February through early May, and kits are immobile and dependent until roughly 8-10 weeks of age. Performing exclusion during that window risks separating mother from kits and trapping kits inside the structure — a guaranteed dead-animal callback within 1-2 weeks. Right approach during kit season is one-way doors that let the family exit but not re-enter, deployed once kits are mobile. Inspections and entry-point identification can happen any time of year. Sweetwater Creek-adjacent properties may need wider perimeter exclusion than typical because of the continuous source-population pressure from the state park.'
      },
      {
        q: 'Are coyotes a problem in Douglasville and the Mirror Lake area?',
        a: 'Yes — coyote sightings are now routine in Douglas subdivisions backing up to Sweetwater Creek State Park, the Annewakee Creek corridor, and the Chattahoochee edge. Mirror Lake, Chapel Hill, and Tributary all report regular activity. Most calls are driven by missing cats, daytime sightings near schools, and den activity in stormwater easements. Resolutions typically combine hazing, removing food sources (pet food left out, accessible trash, fallen fruit), and disrupting den sites rather than lethal control. A licensed contractor can also work the food-source side of the problem at neighboring properties.'
      },
      {
        q: 'What are the legal restrictions on bat removal in Douglas County?',
        a: 'Georgia DNR Wildlife Resources Division regulations restrict bat exclusion during the maternity season — typically May through August — when non-flying pups are present and would be trapped inside the structure to die if exclusion went forward. All bat exclusion in Georgia must use one-way valves, not trapping; trapping bats is essentially banned because the species are protected under both state and federal regulations. Tricolored bat encounters along the Chattahoochee corridor carry additional federal-status concerns because the species is proposed for ESA listing. Douglas contractors hold the required Georgia DNR Region 1 licensing and follow the legal April or September-October exclusion calendar.'
      },
      {
        q: 'How much does wildlife removal cost in Douglas County?',
        a: 'Pricing varies by species and exclusion scope. Suburban subdivision raccoon jobs (Mirror Lake, Tributary, Chapel Hill 1990s-2010s housing) typically run $400-$1,200+. Roof rat work in I-20 corridor subdivisions runs $400-$1,000+. Historic Downtown Douglasville pre-WWII multi-entry raccoon and bat work runs $700-$1,800+. Long-established bat colony remediation in older chimneys can run $2,000-$4,000+ once full guano removal is included. Multi-structure jobs on rural and semi-rural Douglas properties (main house plus barns or outbuildings) run higher. The variable is exclusion scope and remediation, not trapping itself. A Douglas-licensed contractor will quote the property-specific cost during inspection.'
      },
      {
        q: 'Are there protected species in Douglas County I should be aware of?',
        a: 'Yes. The federally proposed tricolored bat (Perimyotis subflavus) appears along the Chattahoochee corridor and any encounter requires careful protocol because of the federal status. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by Georgia DNR regulations during maternity season (May-August). Migratory birds (hawks, owls, woodpeckers, Canada geese) require federal Migratory Bird Treaty Act permits for any active take. Sweetwater Creek State Park, administered by Georgia State Parks, has its own internal wildlife protocols for any work within the park boundary.'
      }
    ];

  } else if (countyName === 'Chatham County') {
    blockA = `Chatham County sits at the mouth of the Savannah River where Georgia meets the Atlantic Ocean, anchored by the historic city of Savannah — one of the oldest and most architecturally significant cities in the American South. With a population of ${county.population.toLocaleString()}, Chatham runs from the Savannah River along its northern boundary down through the Historic District, Ardsley Park, and the inner-city neighborhoods, out to the suburban developments of Pooler and Garden City near the airport, across the islands of Wilmington, Whitemarsh, Skidaway, and Tybee, and south to the Ogeechee River boundary. Established in ${county.established} as one of the original eight Georgia counties and named for William Pitt, 1st Earl of Chatham, the county combines the 1700s-1800s historic-district housing stock under Savannah's iconic live oak canopy with Atlantic coastal salt marsh, tidal creek systems, barrier-island maritime forest, and the suburban-industrial corridor along I-95.`;
    blockB = `${cap(county.regional_wildlife)}. Eastern gray squirrel intrusions are constant across Savannah's Historic District and the older Ardsley Park / Chatham Crescent neighborhoods where mature live oaks touch rooflines, and Virginia opossums shelter under decks and porches across the older inner-city housing stock. Snake calls in Chatham are unlike anything inland Georgia counties handle — the salt marsh edge, tidal creek banks, and waterfront properties produce a steady volume of cottonmouth (water moccasin) encounters that Atlanta-metro counties never see, alongside the rat snake and copperhead calls common across the state. Striped skunks are persistent under sheds and crawl spaces in the suburban-edge subdivisions, and dead-animal calls run year-round given Chatham's near-continuous coastal wildlife activity. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Chatham County including ${top4cities}, plus Tybee Island, Thunderbolt, Bloomingdale, and the unincorporated areas across Wilmington Island, Whitemarsh Island, Skidaway Island, and Isle of Hope. The county's combination of pre-Revolutionary historic housing, Atlantic coastal habitat, alligator-bearing standing water on virtually every property type, and tourism-district food density in the Historic District — combined with the year-round wildlife activity that defines coastal Georgia — means contractors here handle a continuous mix of historic-attic exclusion, alligator referral and removal, big bat colony work in cupolas and steeples, and emergency snake calls along the salt marsh edge.`;
    metaTitle = `Chatham County Wildlife Removal — Savannah, Tybee, Pooler GA`;
    metaDescription = `Licensed wildlife removal in Chatham County, GA — Savannah, Pooler, Tybee Island, Garden City. Alligators, bats, raccoons, snakes — call for same-day service.`;

    geo = { lat: 32.07, lon: -81.10 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Chatham_County,_Georgia',
    ];

    neighboringCounties = [
      { name: 'Effingham County', slug: 'effingham-county', anchor: 'Wildlife removal in Effingham County', blurb: 'directly to the west' },
      { name: 'Bryan County',     slug: 'bryan-county',     anchor: 'Bryan County animal services',        blurb: 'to the south, across the Ogeechee River' },
      { name: 'Liberty County',   slug: 'liberty-county',   anchor: 'Liberty County wildlife services',    blurb: 'to the southwest, along the coastal corridor' },
    ];

    extendedBody = `
      <h2>Chatham County's Coastal Geography Shapes Its Wildlife Activity</h2>
      <p>Chatham County is fundamentally a coastal county, and that single fact distinguishes its residential wildlife removal work from every Georgia county outside the Coastal Region. The county sits at the mouth of the <strong>Savannah River</strong>, with the river forming the northern boundary against South Carolina and the <strong>Ogeechee River</strong> defining the southern boundary. Between the two rivers, Chatham is laced with tidal creeks, salt marsh, and freshwater wetlands that sustain American alligator populations on virtually every property type — golf course ponds, residential retention basins, drainage ditches, and tidal creek banks. The Atlantic Ocean borders the county to the east across the <strong>Tybee Island</strong>, <strong>Wassaw Island</strong>, and <strong>Skidaway Island</strong> barrier system.</p>
      <p>Within or directly bordering the county sit several major public conservation lands: the <strong>Savannah National Wildlife Refuge</strong> on the northern boundary, the <strong>Wassaw Island National Wildlife Refuge</strong> just offshore, <strong>Skidaway Island State Park</strong>, <strong>Fort Pulaski National Monument</strong> on Cockspur Island, and the <strong>Ossabaw Island Heritage Preserve</strong> directly south of the county line. The result is a coastal Georgia county where federally protected habitat sits directly against historic neighborhoods, beach communities, and the suburban-industrial corridor along I-95 — and that interface drives a wildlife-removal call profile that no inland county shares.</p>

      <h3>The Live Oak Canopy and the Salt Marsh Edge</h3>
      <p>Two ecological features dominate the residential wildlife pressure profile. First, the <strong>Savannah Historic District live oak canopy</strong> — a continuous maritime forest of 200- to 300-year-old live oaks draped in Spanish moss running through the city's iconic 22-square grid. That canopy gives gray squirrels, raccoons, and roof rats continuous arboreal travel routes between properties, and the 1700s-1800s housing stock underneath provides extensive structural entry-point inventory. Second, the <strong>salt marsh edge</strong> — every waterfront and tidal-edge property in the county sits against habitat that supports cottonmouths, alligators, raccoons foraging on shellfish, and otters. Chatham's job mix runs heavy on both submarkets simultaneously.</p>

      <h2>Wildlife Species Present in Chatham County</h2>
      <p>Chatham residents call about a wildlife mix that includes coastal-specific species not found inland:</p>
      <ul class="tips-list">
        <li><strong>American alligator</strong> (<em>Alligator mississippiensis</em>) — present in any standing water across the county, including residential ponds, golf-course retention, and drainage infrastructure. Alligators over 4 feet are referred to Georgia DNR rather than removed by private operators</li>
        <li><strong>Raccoons</strong>, <strong>Virginia opossums</strong>, <strong>Eastern gray squirrels</strong>, <strong>Eastern cottontail rabbits</strong> — the year-round residential backbone</li>
        <li><strong>Fox squirrels</strong> — larger and more habitat-specialized than gray squirrels, persisting on the barrier-island and longleaf-pine fragments</li>
        <li><strong>Roof rats</strong> (<em>Rattus rattus</em>) — dominant rodent in the Savannah Historic District; <strong>Norway rats</strong> (<em>Rattus norvegicus</em>) heavier in industrial-corridor and storm-sewer infestations</li>
        <li><strong>Big brown bats</strong>, <strong>evening bats</strong>, and <strong>Brazilian free-tailed bats</strong> (<em>Tadarida brasiliensis</em>) — the Brazilian free-tailed bat is a coastal-specific addition to the bat call mix and forms larger colonies than the inland species</li>
        <li>Snakes — <strong>cottonmouths</strong> (<em>Agkistrodon piscivorus</em>) drive a distinctive call profile in waterfront and tidal-edge properties, alongside <strong>eastern rat snakes</strong>, <strong>copperheads</strong>, and the occasional <strong>eastern diamondback rattlesnake</strong> (the largest venomous snake in North America, present at lower density)</li>
        <li><strong>White-tailed deer</strong> — common in suburban edges and barrier islands</li>
        <li><strong>Striped skunks</strong>, <strong>armadillos</strong> (rapidly expanding), and <strong>feral hogs</strong> in the western rural portions</li>
        <li>Coastal protected species — <strong>sea turtles</strong> nesting on Tybee and Wassaw under federal ESA protection, <strong>bald eagles</strong>, <strong>wood storks</strong>, <strong>painted buntings</strong>, and migratory shorebirds</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Chatham Job Mix</h2>
      <p>Several patterns in Chatham's call volume are distinctive enough to call out:</p>

      <h3>Alligator pressure across the county</h3>
      <p>American alligators are present in essentially every standing-water habitat in Chatham — residential ponds, golf-course retention basins, drainage ditches, retention ponds along I-95, and tidal creek banks. Encounters are routine; lethal control requires Georgia DNR coordination, and any alligator over 4 feet typically requires the DNR Coastal Region office to authorize removal. Most calls are referred for assessment rather than handled in the way an inland raccoon job is. A licensed contractor in this directory will triage the situation, advise on safe distance and avoidance, and coordinate with Georgia DNR when removal is required.</p>

      <h3>Historic District attic exclusion in 1700s-1800s housing</h3>
      <p>The Savannah Historic District is the highest-density historic residential zone in Georgia and one of the highest-density in the country. The 1700s-1800s housing stock — brick row houses, federal-style townhomes, antebellum mansions, and the Victorian-era Ardsley Park / Chatham Crescent expansion — produces entry-point profiles that look nothing like new construction. <strong>Most exclusion jobs in this submarket find 5+ entry points</strong>, structural repair beyond standard sealing is routine, and any work has to coordinate with the <strong>Historic Savannah Foundation</strong> and city historic-preservation review for visible structural changes.</p>

      <h3>Big brown and Brazilian free-tailed bat colonies in historic structures</h3>
      <p>Long-established bat colonies in the Historic District's brick row houses, attic cupolas, and church steeples are routine — many have been continuous in the same structure for 50-100+ years. Big brown bats are the dominant species, but <strong>Brazilian free-tailed bats form larger colonies (sometimes 100-500 individuals) than any inland Georgia bat species</strong>, and the guano accumulation in long-occupied historic-building roosts can be substantial. Georgia DNR restricts active exclusion during the maternity period (roughly May through August); the legal windows are April and September through mid-October.</p>

      <h3>Cottonmouth encounters along the salt marsh edge</h3>
      <p>Cottonmouths (water moccasins) are present at significant density along Chatham's tidal creeks, salt marsh edges, and freshwater wetlands. Waterfront and tidal-edge properties produce a steady volume of cottonmouth calls that Atlanta-metro counties never see. Any snake call on a Chatham waterfront property has to be approached as potentially venomous and identified before handling.</p>

      <h3>Roof rat colonies in the Historic District tourism corridor</h3>
      <p><strong>Roof rats</strong> (<em>Rattus rattus</em>) drive the dominant rodent call volume in the Savannah Historic District, sustained by tourism-district food density (River Street, Bay Street, Broughton Street, Forsyth Park edge) and the 1700s-1800s structural entry-point inventory. Mixed-species infestations (roof rats above, Norway rats below in basements and crawl spaces) are routine in older properties.</p>

      <h2>Federally Protected Species in Chatham County</h2>
      <p>Chatham has more federally protected wildlife than any inland Georgia county. <strong>Sea turtles</strong> — loggerhead, green, leatherback, and Kemp's ridley — nest on Tybee Island, Wassaw Island, and other barrier islands under federal Endangered Species Act protection; nest disturbance is a federal offense. <strong>Wood storks</strong> are federally threatened and use the freshwater wetlands and rookeries countywide. <strong>Bald eagles</strong> are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing under the ESA and is documented in the coastal Georgia bat community. <strong>Piping plovers</strong> and other migratory shorebirds use the barrier-island beach habitat. American alligators are protected under state law and the federal Endangered Species Act's similarity-of-appearance provisions.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Chatham County Animal Services</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, alligators, and similar species are referred to private licensed wildlife control operators (and, for alligators over 4 feet, to Georgia DNR directly). The <strong>Coastal Health District (Chatham County Health Department)</strong> handles rabies-exposure investigations and coordinates with the Georgia Department of Public Health. State-level oversight comes from <strong>Georgia DNR Wildlife Resources Division Coastal Region (Brunswick office)</strong>, which issues the Trapping License and Nuisance Wildlife Control Permit required of commercial operators. Federal protections apply to bats during maternity periods, all migratory birds, sea turtles, wood storks, and the federally proposed tricolored bat. Every contractor in this directory operating in Chatham County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Chatham County, Georgia?',
        a: 'In residential calls across Chatham County, raccoons, eastern gray squirrels, Virginia opossums, roof rats, big brown bats, and snakes (rat snakes plus the regionally distinctive cottonmouth on waterfront properties) make up the bulk of attic and yard intrusions. American alligator calls are routine across the county on properties with standing water — golf courses, retention ponds, tidal creek banks. Brazilian free-tailed bat colonies are a coastal-specific call type in the Savannah Historic District. Larger species — sea turtles on the barrier islands, the occasional eastern diamondback rattlesnake, wood storks, and feral hogs in the rural west — fall under direct Georgia DNR or federal management rather than the private removal industry.'
      },
      {
        q: 'How are alligators handled in Chatham County?',
        a: 'American alligators are protected under Georgia state law and the federal Endangered Species Act\'s similarity-of-appearance provisions. Encounters of alligators under 4 feet may be handled by private licensed nuisance wildlife operators in some situations; <strong>any alligator over 4 feet typically requires Georgia DNR Coastal Region office coordination before removal</strong>. A licensed contractor in this directory will triage the situation, advise on safe distance and avoidance, and coordinate with Georgia DNR when removal is required. Self-attempts at handling or relocation are illegal and dangerous — alligators can move surprisingly quickly on land and are responsible for occasional fatal attacks in coastal Georgia.'
      },
      {
        q: 'How do I handle a bat in my Savannah Historic District home?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Georgia carry rabies risk, are protected by state and federal law during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. The Savannah Historic District\'s 1700s-1800s housing — brick row houses, federal-style townhomes, antebellum mansions with attic cupolas — is the classic substrate for big brown bat and Brazilian free-tailed bat colonies, many of which have been continuous in the same structure for 50-100+ years. Georgia DNR restricts active exclusion during the maternity period (May-August). A licensed contractor will typically schedule work for April or September through mid-October, install one-way exit devices, and seal the structure once the colony has left. Long-established colonies can produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion. Historic-district work also has to coordinate with city historic-preservation review for any visible structural changes.'
      },
      {
        q: 'What snakes should I be worried about in Chatham County?',
        a: 'Chatham residents should be aware of the venomous species the county supports. Cottonmouths (water moccasins) are present at significant density along tidal creeks, salt marsh edges, and freshwater wetlands — encounters are routine on waterfront properties. Copperheads occur in wooded suburban edges and historic district yards. The eastern diamondback rattlesnake — the largest venomous snake in North America — is present at lower density and is treated as a serious encounter when it occurs. The most common non-venomous species, the eastern rat snake, is frequently mistaken for a venomous species and accounts for many calls that turn out to be harmless. A licensed contractor will identify the species before handling and coordinate with the Coastal Health District for any envenomation risk.'
      },
      {
        q: 'Is wildlife removal regulated in Chatham County?',
        a: 'Yes. Wildlife removal in Chatham County operates under three layers of regulation. State-level oversight comes from the Georgia Department of Natural Resources, Wildlife Resources Division Coastal Region (Brunswick office), which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats, all migratory birds, sea turtles nesting on the barrier islands, wood storks, and the federally proposed tricolored bat. American alligator handling has additional state-coordinated protocols, and any alligator over 4 feet generally requires DNR coordination. Chatham County Animal Services handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. The Coastal Health District handles rabies-exposure investigations.'
      },
      {
        q: 'How much does wildlife removal cost in Chatham County?',
        a: 'Pricing varies significantly with species and the scope of exclusion work. Historic District raccoon and squirrel work runs $500-$1,500+ because of the multi-entry-point profiles typical in 1700s-1800s housing. Long-established big brown and Brazilian free-tailed bat colonies in historic structures run $1,500-$4,000+ once full guano remediation is included; multi-decade colonies in church steeples or historic cupolas can run higher. Roof rat work in the Historic District tourism corridor runs $800-$2,500+. Alligator removal is priced separately and may be referred to Georgia DNR. Snake calls are typically a flat per-visit charge. Estimates are property-specific and free.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Chatham?',
        a: 'For most species in coastal Georgia, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular must be scheduled outside the maternity period (May through August); the two legal windows are April and September through mid-October. Sea turtle nesting season (May-October on Tybee and the barrier islands) restricts certain coastal work. Squirrel and raccoon exclusion is best handled outside their main denning seasons, though urgent intrusions can be addressed any time of year using one-way doors. Snake and alligator calls run year-round; alligator activity peaks in spring breeding season (April-June) and during summer warmth. Coastal Georgia\'s mild winters keep wildlife active twelve months a year.'
      },
      {
        q: 'Are there protected species in Chatham County I should be aware of?',
        a: 'Yes — more than any inland Georgia county. Sea turtles (loggerhead, green, leatherback, Kemp\'s ridley) nest on Tybee Island, Wassaw, and the other barrier islands under federal Endangered Species Act protection; nest disturbance is a federal offense. Wood storks are federally threatened. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. The federally proposed tricolored bat is documented in the coastal Georgia bat community. Piping plovers and other migratory shorebirds use the barrier-island beach habitat. American alligators are protected under state law and federal ESA similarity-of-appearance provisions. All bats are protected by Georgia DNR regulations during maternity season. Migratory birds (Canada geese, owls, hawks, woodpeckers, herons, egrets) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];

  } else if (countyName === 'Butts County') {
    heroIntro = `Same-day Jackson wildlife removal across Butts County — including Flovilla, Jenkinsburg, Indian Springs, and the Lake Jackson shoreline communities. Licensed under Georgia DNR.`;

    blockA = `Butts County sits in the central Georgia Piedmont uplands roughly midway between Atlanta and Macon, directly on the I-75 corridor. With a county population of ${county.population.toLocaleString()}, Butts combines the county seat of <a href="/georgia/jackson/"><strong>Jackson</strong></a> (population ~5,900), the smaller incorporated communities of <strong>Flovilla</strong> and <strong>Jenkinsburg</strong>, the unincorporated village of <strong>Indian Springs</strong>, and substantial rural-residential and agricultural acreage on the surrounding Piedmont rolling-hill landscape. Jackson wildlife removal demand is shaped by three geographic features that few other counties this size share: <strong>Indian Springs State Park</strong> (one of the oldest state parks in the United States, founded 1825 — the same year as the county), <strong>Lake Jackson</strong> along the eastern boundary, and the <strong>I-75 corridor</strong> commercial cluster at the Jackson exits.</p><p>Geographically, Butts sits inside the <strong>Ocmulgee River basin</strong> — a 6,180-square-mile watershed that drains across central Georgia. At the eastern county boundary, the Yellow River and the South River converge to form Lake Jackson (4,750 acres) and the headwaters of the Ocmulgee River proper, which then continues south through Jasper, Jones, and Bibb counties on its way to the Altamaha. The <strong>Towaliga River</strong> runs through southern Butts as the dominant water feature inside Indian Springs State Park before entering the Ocmulgee at Lake Juliette in Monroe County. These two tributary systems sustain the county's beaver, otter, and waterfowl populations and continuously feed Butts County wildlife removal calls from lakefront, riverside, and adjacent-acreage properties.</p><p>Jackson was founded in ${county.established} as the first city in the new county and was named for U.S. President Andrew Jackson, who had passed through the area in 1818 en route to fighting the Seminoles in Florida. The original <strong>Butts County Courthouse</strong> on the Jackson town square was burned in 1864 by Union General William T. Sherman's troops during the March to the Sea and then rebuilt in 1898 — and that single late-1800s reconstruction date is the reason Jackson's historic-downtown housing stock along Third Street, Mulberry Street, Holly Street, and the surrounding antebellum and Victorian residential blocks shares a single architectural era. Original masonry chimneys without modern caps, hand-laid brick foundations, pre-modern wood soffits, and brick-veneer construction are the rule across this submarket — and that single era of construction is the direct cause of Jackson's current big-brown-bat chimney colony density and the multi-entry exclusion profiles that define wildlife removal work along the courthouse square today.`;

    blockB = `Three distinct geographic features shape residential wildlife pressure across Butts County — each producing a different call submarket. The full species list is the canonical reference further down the page; this section covers how local nuisance animal removal and humane wildlife control work is shaped by where animals come from and why they end up in residential structures.</p><h3>Lakefront and shoreline species</h3><p>Lake Jackson — the 4,750-acre reservoir at the eastern county boundary — sustains a wooded shoreline forest plus a permanent seasonal-residential lakefront housing inventory. Continuous food subsidy from dock-and-deck areas drives heavy lakefront raccoon activity, and multi-generational raccoon den re-use in lakefront chimney stacks is the rule. Beaver activity along Lake Jackson coves and Towaliga River tributaries drives seasonal flooding-related calls, and brown watersnakes appear regularly on waterfront properties through spring and fall.</p><h3>Pre-1900 chimney bat colonies and historic-downtown housing</h3><p>Jackson's pre-1900 housing around the Butts County Courthouse square hosts long-established big-brown-bat maternity colonies in original masonry chimneys — many spanning 50–100+ years of continuous occupation. Daughters return to natal roosts to whelp, so colony memory is multigenerational and persists across changes in property ownership. The same architectural era — original masonry, pre-modern wood soffits, brick-veneer separation — produces multi-entry residential profiles of 4–5 separate access points per property along Third Street, Mulberry Street, Holly Street, and the surrounding antebellum and Victorian blocks.</p><h3>I-75 corridor rodent pressure</h3><p>The I-75 commercial cluster at Exits 198 (Jackson), 201, and 205 — restaurant dumpsters, hotel waste streams, and gas-station and fast-food clusters — sustains heavy Norway rat populations year-round and acts as the primary dispersal vector into adjacent residential blocks. Roof rats moved up the I-75 corridor through central Georgia during the 2000s–2010s and are now firmly established in Jackson and Jenkinsburg subdivision canopy. Properties within roughly a quarter-mile of the exits typically need expanded-perimeter rodent plans rather than single-property treatment.</p><h3>State park edge and rural species</h3><p>Indian Springs State Park (528 acres, founded 1825 alongside the county) and the surrounding rural and agricultural acreage produce the broadest continuous source population in the county. Flovilla sits directly adjacent to the park, and its per-resident source-population density exceeds nearly any other Butts-area community. The state-park acreage plus the surrounding pine-hardwood remnants drive year-round coyote pressure across the county, sustain feral hog populations on rural-residential edges (with seasonal agricultural damage), and support exceptional white-tailed deer densities. Fox squirrels appear in residential calls because of this pine-hardwood mosaic, and Eastern rat snakes and copperheads concentrate along wooded edges and the Towaliga corridor.`;

    blockC = `Service coverage spans all of Butts County including ${top4cities}, plus the unincorporated communities of Indian Springs, Iron Springs Crossroads, Pepperton, Stark, Worthville, Cork, Fincherville, and McMichael Crossroads. The combination of Jackson's pre-1900 historic-downtown housing, the Lake Jackson lakefront housing inventory, the substantial pine-hardwood acreage surrounding Indian Springs State Park, and the I-75 corridor commercial pressure at Exits 198, 201, and 205 — combined with the year-round wildlife activity that defines central Georgia — means contractors here handle a continuous mix of historic-attic bat exclusion, lakeshore raccoon work, I-75 corridor rodent control, and rural-acreage coyote and feral hog mitigation.`;

    metaTitle = `Wildlife Removal Butts County GA | Jackson & Beyond`;
    // og:title / twitter:title — same wording as metaTitle; emitted raw by county.ejs
    // so the ampersand renders literally ("&") in the social title.
    ogTitle = `Wildlife Removal Butts County GA | Jackson & Beyond`;
    metaDescription = `Licensed Jackson wildlife removal across Butts County, GA. Raccoons, bats, snakes, full exclusion. Same-day service.`;
    heroImage = {
      src: '/images/hero8.webp',
      alt: 'Wildlife removal in Butts County, Georgia — licensed Jackson-area contractor serving Lake Jackson lakefront and pre-1900 historic-downtown properties',
      width: 1440,
      height: 1920,
      caption: 'Butts County wildlife removal — Jackson, Flovilla, Jenkinsburg, Indian Springs, and the Lake Jackson shoreline.',
    };

    geo = { lat: 33.2949, lon: -83.9659 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Butts_County,_Georgia',
      'https://en.wikipedia.org/wiki/Jackson,_Georgia',
    ];
    lastUpdated = '2026-05-25';

    // Priced service offerings. Mirrors the visible pricing table in extendedBody —
    // when set, the county template emits Offer / PriceSpecification structured data
    // inside the LocalBusiness hasOfferCatalog so search engines and AI engines can
    // surface price information. minPrice / maxPrice are numeric; visible table may
    // append "+" for open-ended ranges (e.g. $3,500+) — schema uses the stated number.
    pricing = [
      { name: 'Raccoon trapping & removal',                minPrice: 300,  maxPrice: 650,  notes: 'Lakefront properties often run higher because of multi-entry chimney access' },
      { name: 'Squirrel removal & exclusion',              minPrice: 250,  maxPrice: 550,  notes: 'Includes one-way doors and sealing of identified entry points' },
      { name: 'Bat colony exclusion (historic chimney)',   minPrice: 1200, maxPrice: 3500, notes: 'Pre-1900 Jackson chimneys; Georgia DNR recommends avoiding exclusion April 1–July 31 when pups are flightless, though a licensed operator may perform necessary work then' },
      { name: 'Snake identification & removal',            minPrice: 150,  maxPrice: 350,  notes: 'Higher for confirmed venomous species (copperhead)' },
      { name: 'Rodent (Norway / roof rat) control',        minPrice: 400,  maxPrice: 1200, notes: 'I-75-corridor properties often need expanded-perimeter plans' },
      { name: 'Attic decontamination & remediation',       minPrice: 1000, maxPrice: 4500, notes: 'Insulation removal, HEPA sanitization, damage repair' },
      { name: 'Full home exclusion (multi-entry)',         minPrice: 1500, maxPrice: 4000, notes: 'Galvanized steel mesh, 1-year guarantee' },
    ];

    neighboringCounties = [
      { name: 'Henry County',    slug: 'henry-county',    anchor: 'Wildlife removal in Henry County',    blurb: 'directly to the north, along the I-75 corridor toward McDonough' },
      { name: 'Newton County',   slug: 'newton-county',   anchor: 'Newton County wildlife services',     blurb: 'to the northeast, sharing the Lake Jackson shoreline' },
      { name: 'Jasper County',   slug: 'jasper-county',   anchor: 'Jasper County animal removal',        blurb: 'to the east, sharing the Ocmulgee River drainage' },
      { name: 'Monroe County',   slug: 'monroe-county',   anchor: 'Monroe County wildlife removal',      blurb: 'to the south, including High Falls State Park' },
      { name: 'Lamar County',    slug: 'lamar-county',    anchor: 'Lamar County wildlife services',      blurb: 'to the southwest, along the Towaliga River corridor' },
      { name: 'Spalding County', slug: 'spalding-county', anchor: 'Spalding County animal removal',      blurb: 'to the west, toward Griffin' },
    ];

    extendedBody = `
      <aside class="answer-box" style="background:#f1f5f9;border-left:4px solid #2e7d32;padding:18px 22px;margin:0 0 28px;border-radius:0 8px 8px 0;">
        <h3 style="margin:0 0 10px;font-size:1.1rem;color:#1b5e20;">Quick Answer — Wildlife Removal in Butts County, GA</h3>
        <p style="margin:0;font-size:0.95rem;line-height:1.55;">Butts County wildlife removal is handled by one licensed contractor serving <a href="/georgia/jackson/">Jackson</a>, <a href="/georgia/flovilla/">Flovilla</a>, <a href="/georgia/jenkinsburg/">Jenkinsburg</a>, Indian Springs, and the Lake Jackson shoreline. Core services include <a href="/georgia/jackson/raccoon-removal/">raccoon removal in Jackson</a>, <a href="/georgia/jackson/squirrel-removal/">squirrel removal</a>, <a href="/georgia/">Georgia wildlife exclusion</a>, <a href="/georgia/jackson/snake-removal/">snake removal</a>, <a href="/georgia/jackson/rat-removal/">I-75 corridor rodent control</a>, attic remediation, and humane trapping. All work is licensed under the Georgia DNR Wildlife Resources Division and typically scheduled same-day. Jackson — the county seat — generates the highest call volume because of its pre-1900 historic-downtown housing stock and Lake Jackson lakefront properties.</p>
      </aside>

      <h2>Butts County Geography Shapes Jackson-Area Wildlife Activity</h2>
      <p>Butts County occupies a transitional position in the central Georgia <strong>Piedmont uplands</strong>, sitting squarely between the southern fringe of metro Atlanta and the Macon-Bibb metro to the south. The county is part of the <strong>Ocmulgee River basin</strong> — a 6,180-square-mile watershed that drains across the center of Georgia and forms at the eastern edge of the county where the Yellow River and South River meet to create <strong>Lake Jackson</strong> and the headwaters of the Ocmulgee proper. The <strong>Towaliga River</strong> runs through southern Butts and is the dominant water feature inside <a href="https://gastateparks.org/IndianSprings" target="_blank" rel="noopener"><strong>Indian Springs State Park</strong></a>, one of the oldest state parks in the United States, established in 1825 — the same year the county itself was created. The I-75 corridor cuts through the county center and produces a concentrated commercial-and-rest-stop cluster at the Jackson exits that has a direct effect on the local rodent population profile.</p>

      <p>Within or directly adjacent to the county sit several public lands and ecological features that drive residential wildlife pressure: Indian Springs State Park (528 acres), the Lake Jackson shoreline, the Towaliga River corridor, <strong>Dauset Trails Nature Center</strong> (adjacent to Indian Springs, with a Towaliga River waterfall), and — just across the southern county line in Monroe County — <strong>High Falls State Park</strong>, whose Towaliga River cascades draw heavy visitor traffic through Butts. The result is a small Piedmont county where protected and semi-protected habitat sits directly against historic Jackson neighborhoods, lakefront subdivisions, and rural-residential acreage — and that interface drives the local Jackson wildlife removal call profile.</p>

      <h3>Lake Jackson and the Ocmulgee Headwaters</h3>
      <p>Lake Jackson — a 4,750-acre reservoir formed where the Yellow and South Rivers meet at the eastern Butts boundary — supports a wooded shoreline forest plus a substantial inventory of seasonal-residential and full-time lakefront housing. Continuous food subsidy from dock-and-deck areas keeps the lakefront raccoon population well-fed and dense; multi-generational raccoon den re-use in lakefront chimney stacks and outbuilding lofts is the rule rather than the exception. The Ocmulgee River drainage forms here and continues south through Jasper, Jones, and Bibb counties — supporting the watershed-wide biodiversity described by the <a href="https://rivercenter.uga.edu/resources/river-basins-of-georgia/ocmulgee/" target="_blank" rel="noopener">UGA River Basin Center</a>.</p>

      <h2>Wildlife Species Present in Butts County</h2>
      <p>Butts residents most frequently call about animals that have moved from Indian Springs State Park, the Lake Jackson shoreline, or the surrounding rural acreage into residential structures:</p>
      <ul class="tips-list">
        <li><a href="/georgia/jackson/raccoon-removal/"><strong>Raccoons</strong></a> (<em>Procyon lotor</em>) — heaviest densities along the Lake Jackson shoreline; food-subsidized waterfront individuals often reach 15-20+ lb, with the heaviest occasionally exceeding 22 lb</li>
        <li><a href="/georgia/jackson/squirrel-removal/"><strong>Eastern gray squirrels</strong></a> (<em>Sciurus carolinensis</em>) — constant across Jackson's pre-1900 courthouse-square housing and the suburban canopy</li>
        <li><a href="/georgia/jackson/squirrel-removal/"><strong>Fox squirrels</strong></a> (<em>Sciurus niger</em>) — appear in residential calls because of the substantial pine-hardwood remnant acreage surrounding Indian Springs State Park</li>
        <li><a href="/georgia/jackson/squirrel-removal/"><strong>Southern flying squirrels</strong></a> in older Jackson housing</li>
        <li><a href="/georgia/jackson/bat-removal/"><strong>Big brown bats</strong></a> (<em>Eptesicus fuscus</em>) — long-established colonies in original masonry chimneys around the Butts County Courthouse square (detailed below)</li>
        <li><a href="/georgia/jackson/bat-removal/"><strong>Evening bats</strong></a> (<em>Nycticeius humeralis</em>) in older Jackson and Flovilla housing</li>
        <li><a href="/georgia/jackson/bat-removal/"><strong>Tricolored bats</strong></a> (<em>Perimyotis subflavus</em>) — federally proposed for listing; documented in central Georgia and may appear in pre-1900 Jackson chimney colonies (USFWS species page linked below)</li>
        <li><a href="/georgia/jackson/rat-removal/"><strong>Norway rats</strong></a> (<em>Rattus norvegicus</em>) — concentrated in pre-1900 historic-downtown commercial blocks and the I-75 commercial cluster at the Jackson exits</li>
        <li><a href="/georgia/jackson/rat-removal/"><strong>Roof rats</strong></a> (<em>Rattus rattus</em>) — moved up the I-75 corridor through central Georgia during the 2000s-2010s and are firmly established in Jackson and Jenkinsburg subdivision canopy</li>
        <li><a href="/georgia/jackson/opossum-removal/"><strong>Virginia opossums</strong></a>, <a href="/georgia/jackson/skunk-removal/"><strong>striped skunks</strong></a>, <strong>Eastern cottontail rabbits</strong>, <strong>nine-banded armadillos</strong> (rapidly expanding north through central Georgia)</li>
        <li><strong>Coyotes</strong> — high densities across the county because of surrounding rural and state-park source habitat</li>
        <li><strong>Beavers</strong> along Towaliga River tributaries and Lake Jackson coves</li>
        <li><strong>White-tailed deer</strong> — exceptional densities along the Indian Springs State Park and Lake Jackson corridors</li>
        <li><strong>Feral hogs</strong> — established across rural Butts acreage; agricultural damage seasonal</li>
        <li><a href="/georgia/jackson/snake-removal/"><strong>Snakes</strong></a> — <strong>Eastern rat snake</strong> (frequently mistaken for venomous), <strong>copperhead</strong> (along wooded edges and the Towaliga corridor), and the occasional <strong>brown watersnake</strong> on lakefront properties</li>
      </ul>

      <h2>Federally Protected Species in the Butts County Watersheds</h2>
      <p>The <a href="https://www.fws.gov/species/tricolored-bat-perimyotis-subflavus" target="_blank" rel="noopener"><strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>)</a> is federally proposed for listing under the Endangered Species Act and is documented in central Georgia — encounters in pre-1900 Jackson chimney colonies require careful protocol. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act; nesting pairs occur at Lake Jackson. <strong>Migratory birds</strong> — including Canada geese, hawks, owls, woodpeckers, and chimney swifts — are protected under the Migratory Bird Treaty Act and require federal permits for any active take.</p>

      <h2>Typical Wildlife Removal Pricing in Butts County</h2>
      <p>Pricing varies with species, property complexity, and the scope of exclusion work — these ranges reflect what most homeowners in the Jackson and Lake Jackson submarkets pay for completed work. Free phone estimates are standard once species and structure are identified.</p>
      <table class="pricing-table" style="width:100%;border-collapse:collapse;margin:18px 0;font-size:0.95rem;">
        <thead>
          <tr style="background:#f1f5f9;text-align:left;">
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Service</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Typical Range</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Raccoon trapping &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$300–$650</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Lakefront properties often run higher because of multi-entry chimney access</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Squirrel removal &amp; exclusion</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$250–$550</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Includes one-way doors and sealing of identified entry points</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Bat colony exclusion (historic chimney)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,200–$3,500+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Pre-1900 Jackson chimneys; Georgia DNR recommends avoiding exclusion April 1–July 31 when pups are flightless, though a licensed operator may perform necessary work then</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Snake identification &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$150–$350 per visit</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Higher for confirmed venomous species (copperhead)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Rodent (Norway/roof rat) control</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$400–$1,200</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">I-75-corridor properties often need expanded-perimeter plans</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Attic decontamination &amp; remediation</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,000–$4,500</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Insulation removal, HEPA sanitization, damage repair</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Full home exclusion (multi-entry)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,500–$4,000+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Galvanized steel mesh, 1-year guarantee</td></tr>
        </tbody>
      </table>

      <h2>Local Authorities and Regulations</h2>
      <p>Butts County wildlife removal is regulated at three levels. <strong><a href="https://buttscountyga.com/" target="_blank" rel="noopener">Butts County government</a></strong> handles county-level services but does not respond to most nuisance wildlife calls — raccoons, squirrels, bats, snakes, beavers, coyotes, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong><a href="https://georgiawildlife.com/" target="_blank" rel="noopener">Georgia Department of Natural Resources, Wildlife Resources Division</a></strong>, which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats, all migratory birds, and the federally proposed tricolored bat; in addition, Georgia DNR recommends avoiding bat exclusion April 1–July 31, when flightless pups are present — a DNR recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window. Large or dangerous wildlife — black bears, white-tailed deer, feral hogs, and similar species — falls under direct Georgia DNR Wildlife Resources Division management, and any encounter that exceeds reasonable private-contractor scope should be referred to DNR. Every contractor in this directory operating in Butts County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Butts County, Georgia?',
        a: 'In Jackson wildlife removal calls across Butts County, raccoons, Eastern gray squirrels, Virginia opossums, big brown bats, Norway rats (in the I-75 commercial cluster and pre-1900 downtown blocks), and roof rats (in 1990s-2010s subdivisions along the I-75 corridor) make up the bulk of attic and yard intrusions. Snake calls — primarily Eastern rat snakes and the occasional copperhead — concentrate along the Towaliga River corridor through Indian Springs State Park and on Lake Jackson shoreline properties. Coyotes are firmly established countywide because of the surrounding rural and state-park source habitat. Larger species — white-tailed deer, feral hogs in rural acreage, and the occasional black bear passing through the more remote edges — fall under direct Georgia DNR Wildlife Resources Division management rather than the private wildlife removal industry.'
      },
      {
        q: 'Why are pre-1900 Jackson homes around the courthouse square so wildlife-prone?',
        a: 'Jackson\'s pre-1900 housing — particularly the antebellum and Victorian residential blocks along Third Street, Mulberry Street, Holly Street, and the surrounding Butts County Courthouse square — features original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, pre-modern wood soffits with corner separation, and brick-veneer separation where mortar has aged out. Multi-entry profiles (4-5 separate access points per property) are the rule on courthouse-square historic properties, not the exception. Big brown bat maternity colonies in original masonry chimneys are routinely 50-100+ years old by the time a homeowner first notices activity — daughters return to natal roosts to whelp, so colony memory is multigenerational and persists across decades of property ownership.'
      },
      {
        q: 'How does Lake Jackson affect wildlife pressure on lakefront properties?',
        a: 'Lake Jackson — the 4,750-acre reservoir at the eastern Butts County boundary — sustains a wooded shoreline forest plus a permanent source population of raccoons, opossums, bats, and snakes. Continuous food subsidy from dock-and-deck areas keeps the lakefront raccoon population well-fed and dense year-round. Multi-generational raccoon den re-use in lakefront chimney stacks and outbuilding lofts is the rule. Most lakefront jobs require full chimney-cap installation plus crawlspace and outbuilding sealing — single-entry exclusion rarely holds because the source population is permanent. Beaver activity along Lake Jackson coves and Towaliga River tributaries also generates seasonal calls.'
      },
      {
        q: 'Is wildlife removal regulated in Butts County?',
        a: 'Yes. All commercial wildlife removal in Butts County operates under Georgia DNR Wildlife Resources Division licensing. Georgia DNR requires every commercial wildlife trapper to hold a Trapping License, and for properties using lethal control, a Nuisance Wildlife Control Permit. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers, chimney swifts), and the federally proposed-for-listing tricolored bat documented in central Georgia. Georgia DNR also recommends avoiding bat exclusion April 1 through July 31, when flightless pups are present — a recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window. Large game species — white-tailed deer, black bears, and feral hogs — fall under direct Georgia DNR management rather than the private removal industry. Every contractor in this directory operating in Butts County holds the applicable state and federal credentials.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Butts County?',
        a: 'For most species in central Georgia, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular should avoid the window Georgia DNR flags for flightless pups — April 1 through July 31 — to keep non-volant pups from being sealed inside; this is a DNR recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window when a situation requires it. Outside that window, late summer through early spring is the preferred time for permanent bat work. Squirrel and raccoon exclusion is best handled outside their main denning seasons (February through April for both species in central Georgia), though urgent intrusions can be addressed any time of year using one-way doors. Snake and rodent calls run year-round. Central Georgia\'s mild winters keep wildlife active twelve months a year — call volume here never fully drops off the way it does in northern states.'
      },
      {
        q: 'How much does wildlife removal cost in Jackson and Butts County?',
        a: 'Pricing varies significantly with species, property complexity, and the scope of exclusion work. A standard raccoon trapping-and-removal job runs $300-$650; lakefront properties on Lake Jackson often run higher because of multi-entry chimney access. Squirrel removal with exclusion runs $250-$550. Pre-1900 Jackson chimney bat colony exclusion — including federal tricolored-bat compliance — runs $1,200-$3,500+. Norway and roof rat control runs $400-$1,200; I-75-corridor properties often need expanded-perimeter plans rather than single-property treatment. Full home exclusion with galvanized steel mesh and a 1-year guarantee runs $1,500-$4,000+. Attic decontamination after a long-established colony can add $1,000-$4,500. The most accurate way to get a number is a free phone consult — most contractors quote at no cost once species and structure are identified.'
      },
      {
        q: 'Does Indian Springs State Park affect wildlife pressure in Flovilla?',
        a: 'Yes — significantly. Flovilla (~700 residents) sits directly adjacent to Indian Springs State Park, one of the oldest state parks in the United States. The source-population density per Flovilla resident exceeds nearly any other community in Butts County. Continuous pressure from the immediately adjacent 528-acre state-park acreage and the Towaliga River corridor produces year-round residential calls for raccoons, opossums, fox squirrels, bats, coyotes, and snakes. Most Flovilla wildlife work involves multi-structure rural-residential properties with detached barns, sheds, and equipment buildings — effective exclusion plans here inspect every structure rather than treating only the main house.'
      },
      {
        q: 'Are bats protected in Georgia?',
        a: 'Yes. All bat species in Georgia are protected by state law, and several — including the federally proposed-for-listing tricolored bat (Perimyotis subflavus) — carry additional federal protection under the Endangered Species Act. Georgia DNR recommends avoiding active bat exclusion from April 1 through July 31, when flightless pups are present and could be sealed inside. This is a DNR recommendation rather than a flat statutory ban — a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window when a situation requires it, timed carefully to avoid trapping pups. Outside that window, late summer through early spring is the preferred time for permanent exclusion. All <a href="/georgia/">wildlife work in Georgia</a> must use one-way exit devices rather than physical trapping. A licensed humane wildlife control operator will inspect the structure, schedule exclusion appropriately, and seal entry points only after the colony has exited.'
      },
      {
        q: 'Do raccoons come back after removal?',
        a: 'Yes — unless the exclusion work is complete. Trap-and-relocate without sealing entry points has a near-100% recurrence rate within weeks, because the property is still broadcasting access cues (open soffit corners, missing chimney caps, gaps in foundation vents) to neighboring raccoons. Effective <a href="/georgia/raccoon-removal/">Georgia raccoon work</a> pairs trapping with structural exclusion: one-way doors on confirmed entry points, galvanized steel mesh on chimney chases, and sealed soffit returns. With full multi-entry exclusion, recurrence drops to under 10% within the first year. Lake Jackson lakefront properties are an exception — the permanent shoreline source population means even fully sealed homes see new pressure from new individuals, so annual inspection is recommended.'
      },
      {
        q: 'What should I do if I hear scratching in my attic?',
        a: 'Scratching in the attic almost always means raccoons, squirrels, or rats — and the specific sound pattern is diagnostic. Heavy, slow scratching with thumps usually means raccoons (most active at dusk and dawn). Fast, light scratching during the day points to squirrels. Steady scurrying or chewing at night, especially in walls or near soffit lines, is most often rats. Do not enter the attic yourself, do not set poison (poisoned animals die in the structure and cause weeks of odor remediation work), and do not try to block the entry hole before the animal is out (mothers will tear through drywall to reach trapped pups). Call a licensed wildlife removal contractor for an inspection — Butts County professionals routinely identify the species in under 15 minutes from sound, droppings, and entry-point evidence, and can scope humane removal plus exclusion in one visit.'
      }
    ];

  } else if (countyName === 'Crawford County') {
    heroIntro = `Same-day Knoxville and Roberta wildlife removal across Crawford County — including the Flint River corridor, the US 80 corridor, and the rural pine-hardwood acreage that defines most of the county. Licensed under Georgia DNR.`;

    blockA = `Crawford County sits in middle Georgia directly on the geological <strong>Fall Line</strong> — the continental boundary where the rolling Piedmont uplands give way to the sandy Coastal Plain — about 20 miles west of Macon-Bibb and 95 miles south of Atlanta. With a county population of just ${county.population.toLocaleString()}, Crawford is one of the lowest-density counties in middle Georgia: the small county seat of <a href="/georgia/knoxville/"><strong>Knoxville</strong></a> (population ~300), the slightly larger town of <a href="/georgia/roberta/"><strong>Roberta</strong></a> (~700) along the US 80 corridor, and an overwhelming majority of the county footprint as undeveloped pine-hardwood forest, agricultural land, and rural-residential acreage. That land-base profile is the single most important driver of the Crawford wildlife removal call mix — source-population density per unit of human population here exceeds nearly every other middle-Georgia county.</p><p>Geographically, Crawford is bounded by the <strong>Flint River</strong> along its western edge — a major Georgia river that drains south from metro Atlanta through middle Georgia to the Florida panhandle — and by <strong>Echeconnee Creek</strong> along its eastern boundary with Peach County. Between those two waterways the county is split ecologically by the Fall Line itself: the northern half of Crawford sits in Piedmont rolling-hardwood country, while the southern half drops into Coastal Plain sandhill and longleaf-pine remnant habitat. Few Georgia counties contain that kind of crossing in a single political boundary, and the wildlife species list reflects it — fox squirrels, gopher tortoises in southern sandhill remnants, cottonmouths along the Flint, plus the standard Piedmont raccoon-and-bat mix in the historic-downtown housing.</p><p>Knoxville was founded in ${county.established} as the county seat of the new county and is one of the oldest continuously-operating county seats in Georgia. The <strong>Knoxville Historic Courthouse</strong> (pre-Civil War) and the <strong>Old Knoxville Jail</strong> still anchor the small historic-downtown square, and the surrounding pre-1900 housing inventory — uncapped masonry chimneys, hand-laid brick foundations, pre-modern wood soffits, and original brick-veneer construction — gives Crawford a much higher proportion of multi-entry exclusion work than its population would suggest. Roberta's housing is a blend of pre-1900 historic-downtown along Main Street with 1950s–2000s rural-residential and small-town subdivision construction on the city edges. Both small towns sit along the <strong>US 80 corridor</strong>, which runs east to Macon and west toward Columbus and which functions as Crawford's only meaningful commercial-and-rodent dispersal vector.`;

    blockB = `Three distinct geographic features shape residential wildlife pressure across Crawford County — each producing a different submarket inside what looks on the surface like a single rural county. The full species list is further down the page; this section covers how local nuisance animal removal and humane wildlife control work is shaped by where animals come from and why they end up in residential structures.</p><h3>Flint River corridor and bottomland source pressure</h3><p>The Flint River along the western Crawford boundary sustains a continuous bottomland-forest source population for raccoons, opossums, beavers, rat snakes, and — distinctively for middle Georgia — <strong>cottonmouths</strong> (<em>Agkistrodon piscivorus</em>). The Flint corridor preserves the slack-water backwater sloughs, river-bend pools, and adjacent wet bottomland these snakes prefer, giving Crawford's Flint reaches a genuine cottonmouth presence. Riparian Crawford property along the Flint absorbs more cottonmouth encounter pressure than any non-river property elsewhere in the county; most reported "cottonmouth" calls turn out to be misidentified brown or banded water snakes (Nerodia), and species ID before any removal attempt matters. The Flint corridor also supports the lower-river American alligator population — encounters over 4 feet should be referred to Georgia DNR rather than handled privately.</p><h3>Pre-Civil War Knoxville chimney bat colonies and historic-downtown housing</h3><p>Knoxville's pre-1900 housing around the historic Knoxville Courthouse and Old Knoxville Jail hosts long-established big-brown-bat maternity colonies in original masonry chimneys — many spanning <strong>many decades of continuous occupation</strong>. Because Crawford is one of Georgia's oldest counties (1822) and Knoxville one of the state's oldest continuously-operating county seats, the pre-1900 housing inventory has had the time to accumulate multi-generational colony tenure. Daughters return to natal roosts to whelp, so colony memory persists across changes in property ownership. The same single architectural era — original masonry, pre-modern wood soffits, brick-veneer separation — produces multi-entry residential profiles of 4–5 separate access points per property in the courthouse-square historic district. Roberta's older historic-downtown core along Main Street shows similar but smaller-tenure colonies. The federally protected <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is documented across middle Georgia and may appear in pre-1900 Knoxville chimney colonies, layering federal ESA-compliance documentation onto the standard Georgia DNR maternity-window protocol.</p><h3>Pine-hardwood mosaic, sandhill remnants, and rural-acreage species</h3><p>Most of Crawford County is undeveloped pine-hardwood forest, mature hunting acreage, and small-farm landscape — and that land base produces the broadest continuous source population in middle Georgia. <strong>Fox squirrels</strong> (<em>Sciurus niger</em>) are routine residential calls across Crawford because the open-pine country with scattered mature hardwoods is textbook fox-squirrel habitat; per-resident fox squirrel call rate here exceeds nearly any other middle-Georgia county. The <strong>sandhill and longleaf-pine remnants</strong> across southern Crawford host state-listed <strong>gopher tortoises</strong> (<em>Gopherus polyphemus</em>) which are protected under Georgia law and which cannot be moved or excluded without state coordination. Coyote density per unit of human population is exceptionally high — Crawford's small human population and large rural land base produce coyote pressure on small-farm chicken coops, outbuildings, and rural homesteads that small-town counties in metro Atlanta never face. Armadillos are firmly established countywide and routinely root up rural-residential lawns and foundation plantings. White-tailed deer and feral hogs both reach exceptional densities on Crawford acreage — Crawford is a significant deer-and-hog hunting county — though both species fall under Georgia DNR Wildlife Resources Division management rather than the private removal industry. <strong>Brazilian free-tailed bats</strong> (<em>Tadarida brasiliensis</em>) appear in some Crawford commercial buildings and along the US 80 corridor in colonies that can number in the hundreds, significantly larger than the residential big-brown colonies that define Knoxville's chimney work.</p><h3>US 80 corridor rodent and roof-rat dispersal</h3><p>The US 80 commercial corridor between Roberta and the Bibb-Peach county line is the county's only meaningful rodent-dispersal vector. Norway rat populations concentrate in the small Knoxville and Roberta historic-downtown commercial blocks — pre-1900 brick storefronts with aged foundations, small-town restaurant and grocery operations, and the vulnerable basement-and-crawlspace inventory of pre-1900 commercial buildings sustain Norway rat ecology. Roof rats moved up the I-75 corridor through middle Georgia during the 2000s–2010s and now appear in Crawford residential housing primarily along the US 80 corridor between Roberta and the eastern county line, climbing mature tree canopy into attics via overhanging branches and soffit-to-fascia transitions. Multi-structure rural-acreage properties — residence plus barns, sheds, equipment storage, chicken coops — produce a routine outbuilding-rat call stream alongside the residential work.`;

    blockC = `Service coverage spans all of Crawford County including ${top4cities}, plus the unincorporated communities of Allentown Crossroads, Lizella (shared with Bibb), Musella, Maynard's Mill, Hopewell, and the rural acreage along the Flint River and the US 80 corridor. The combination of Knoxville's pre-Civil War historic-downtown housing, the Flint River corridor source population, the substantial pine-hardwood and longleaf-pine remnant acreage that covers most of the county, the southern sandhill habitat with state-listed gopher tortoises, and the US 80 corridor as the only meaningful commercial-rodent dispersal vector — combined with the year-round wildlife activity that defines middle Georgia's Fall Line climate — means contractors here handle a continuous mix of pre-1900 chimney bat exclusion, Flint-corridor cottonmouth and raccoon work, fox-squirrel attic exclusion on rural-acreage properties, rural-homestead coyote and feral-hog mitigation, and US 80 corridor roof-rat control. This is not a high-call-volume county compared with metro Atlanta, but the work profile per job is unusually deep because of the historic housing stock and the multi-structure rural-property mix.`;

    metaTitle = `Crawford County Wildlife Removal, GA | Knoxville & Roberta`;
    metaDescription = `Licensed wildlife removal in Crawford County, GA — Knoxville, Roberta, Flint River. Raccoons, bats, snakes, fox squirrels, full exclusion. Same-day.`;

    geo = { lat: 32.7177, lon: -83.989 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Crawford_County,_Georgia',
      'https://en.wikipedia.org/wiki/Knoxville,_Georgia',
      'https://en.wikipedia.org/wiki/Roberta,_Georgia',
      'https://en.wikipedia.org/wiki/Flint_River_(Georgia)',
    ];
    lastUpdated = '2026-05-17';

    pricing = [
      { name: 'Raccoon trapping & removal',                minPrice: 300,  maxPrice: 650,  notes: 'Knoxville pre-1900 chimney work and Flint-corridor properties often run higher' },
      { name: 'Fox & gray squirrel removal & exclusion',   minPrice: 300,  maxPrice: 700,  notes: 'Fox squirrels on rural-acreage properties run 1.5–2× standard scope' },
      { name: 'Bat colony exclusion (historic chimney)',   minPrice: 1500, maxPrice: 4000, notes: 'Pre-Civil War Knoxville chimneys; Georgia DNR recommends avoiding exclusion Apr 1–Jul 31 (flightless pups present)' },
      { name: 'Snake identification & removal',            minPrice: 150,  maxPrice: 400,  notes: 'Higher for confirmed venomous species (copperhead, cottonmouth on the Flint)' },
      { name: 'Rodent (Norway / roof rat) control',        minPrice: 400,  maxPrice: 1200, notes: 'US 80 corridor and multi-structure rural-acreage properties' },
      { name: 'Attic decontamination & remediation',       minPrice: 1000, maxPrice: 4500, notes: 'Long-tenure Knoxville colonies produce large guano-remediation scope' },
      { name: 'Full home exclusion (multi-entry)',         minPrice: 1500, maxPrice: 4000, notes: 'Galvanized steel mesh, 1-year guarantee; historic-district properties run higher' },
    ];

    neighboringCounties = [
      { name: 'Bibb County',    slug: 'bibb-county',    anchor: 'Bibb County wildlife removal',          blurb: 'directly east, toward Macon along the US 80 corridor' },
      { name: 'Peach County',   slug: 'peach-county',   anchor: 'Peach County wildlife services',        blurb: 'to the east-southeast, across Echeconnee Creek' },
      { name: 'Houston County', slug: 'houston-county', anchor: 'Houston County animal removal',         blurb: 'to the southeast, including Fort Valley and Warner Robins' },
      { name: 'Macon County',   slug: 'macon-county',   anchor: 'Macon County wildlife removal',         blurb: 'directly to the south' },
      { name: 'Taylor County',  slug: 'taylor-county',  anchor: 'Taylor County wildlife services',       blurb: 'to the southwest, across the Flint River' },
      { name: 'Talbot County',  slug: 'talbot-county',  anchor: 'Talbot County animal removal',          blurb: 'to the west, across the Flint River' },
      { name: 'Upson County',   slug: 'upson-county',   anchor: 'Upson County wildlife services',        blurb: 'to the northwest, including Thomaston' },
      { name: 'Monroe County',  slug: 'monroe-county',  anchor: 'Monroe County wildlife removal',        blurb: 'to the north, including High Falls State Park' },
    ];

    extendedBody = `
      <aside class="answer-box" style="background:#f1f5f9;border-left:4px solid #2e7d32;padding:18px 22px;margin:0 0 28px;border-radius:0 8px 8px 0;">
        <h3 style="margin:0 0 10px;font-size:1.1rem;color:#1b5e20;">Quick Answer — Wildlife Removal in Crawford County, GA</h3>
        <p style="margin:0;font-size:0.95rem;line-height:1.55;">Crawford County wildlife removal is handled by licensed contractors serving <a href="/georgia/knoxville/">Knoxville</a>, <a href="/georgia/roberta/">Roberta</a>, the Flint River corridor, and the rural pine-hardwood acreage that covers most of the county. Core services include <a href="/georgia/roberta/raccoon-removal/">raccoon removal</a>, <a href="/georgia/roberta/squirrel-removal/">fox and gray squirrel exclusion</a>, <a href="/georgia/roberta/bat-removal/">pre-Civil War Knoxville chimney bat exclusion</a>, <a href="/georgia/roberta/">snake removal including Flint-corridor cottonmouths</a>, <a href="/georgia/roberta/rat-removal/">US 80 corridor rodent control</a>, attic remediation, and humane trapping. All work is licensed under the Georgia DNR Wildlife Resources Division and typically scheduled same-day. Knoxville and Roberta together account for most call volume, with rural-acreage properties driving the deepest multi-structure scopes.</p>
      </aside>

      <h2>Crawford County Geography Shapes the Knoxville and Roberta Wildlife Call Mix</h2>
      <p>Crawford County occupies a transitional position in middle Georgia, sitting squarely on the geological <strong>Fall Line</strong> — the continental boundary where the rolling Piedmont uplands give way to the sandy Coastal Plain. The county is split ecologically by that boundary: the northern half is Piedmont rolling-hardwood country, while the southern half drops into Coastal Plain sandhill and longleaf-pine remnant habitat. Few Georgia counties contain that crossing in a single political boundary, and the residential wildlife species list reflects it — fox squirrels, gopher tortoises in southern sandhill remnants, cottonmouths along the Flint River, plus the standard Piedmont raccoon-and-bat mix in the historic-downtown housing of <a href="https://en.wikipedia.org/wiki/Knoxville,_Georgia" target="_blank" rel="noopener"><strong>Knoxville</strong></a>.</p>

      <p>Within or directly bordering the county sit several ecological features that drive residential wildlife pressure: the <strong>Flint River</strong> bottomland corridor along the western boundary (a major Georgia river draining from metro Atlanta south to the Florida panhandle, supporting one of the state's most intact slack-water aquatic ecosystems), <strong>Echeconnee Creek</strong> along the eastern boundary with Peach County, the substantial undeveloped <strong>pine-hardwood forest acreage</strong> that covers most of the county footprint, and the <strong>sandhill and longleaf-pine remnants</strong> across southern Crawford that host state-listed gopher tortoises. The result is a low-density rural county where source habitat sits directly against the small-town residential blocks of Knoxville and Roberta along the <strong>US 80 corridor</strong>, plus the surrounding rural-acreage properties on which most Crawford residents actually live — and that interface drives the local wildlife removal call profile.</p>

      <h3>The Flint River Corridor and Cottonmouth Pressure</h3>
      <p>The Flint River along Crawford's western boundary sustains a continuous bottomland-forest source population for raccoons, opossums, beavers, rat snakes, and — distinctively for middle Georgia — <strong>cottonmouths</strong>. The Flint corridor preserves the slack-water habitat these snakes prefer, giving Crawford's Flint reaches a genuine cottonmouth presence. Most reported cottonmouth encounters across Crawford turn out to be misidentified non-venomous water snakes (Nerodia species — brown water snakes, banded water snakes), so professional identification before any removal attempt matters; safe documentation from 8+ feet is the right approach. American alligators occasionally appear in the lower Flint reaches and any encounter over 4 feet should be referred to Georgia DNR rather than handled privately. The watershed-wide biodiversity of the Flint is described by the <a href="https://rivercenter.uga.edu/resources/river-basins-of-georgia/flint/" target="_blank" rel="noopener">UGA River Basin Center</a>.</p>

      <h3>Knoxville's Pre-Civil War Historic-Downtown Housing</h3>
      <p><strong>Knoxville</strong> (~300 population) is one of Georgia's oldest continuously-operating county seats, founded in 1822 alongside the county itself. The pre-Civil War historic downtown surrounding the <strong>Knoxville Historic Courthouse</strong> and the <strong>Old Knoxville Jail</strong> hosts an exceptionally intact inventory of pre-1900 housing for a small middle-Georgia county. Original masonry chimneys without modern caps, hand-laid brick foundations, pre-modern wood soffits, and brick-veneer separation produce multi-entry residential profiles of 4–5 separate access points per property in the historic district. <strong>Big-brown-bat maternity colonies</strong> in these chimneys routinely span many decades of continuous occupation — colony tenure that exceeds what most middle-Georgia counties produce because Knoxville's pre-1900 housing inventory has had a century-plus to accumulate multi-generational roost memory.</p>

      <h2>Wildlife Species Present in Crawford County</h2>
      <p>Crawford residents most frequently call about animals that have moved from the Flint River corridor, the surrounding pine-hardwood acreage, or the southern sandhill habitat into residential structures:</p>
      <ul class="tips-list">
        <li><a href="/georgia/roberta/raccoon-removal/"><strong>Raccoons</strong></a> (<em>Procyon lotor</em>) — heaviest pressure along the Flint River corridor and on Knoxville pre-Civil War historic-district properties with uncapped masonry chimneys</li>
        <li><a href="/georgia/roberta/squirrel-removal/"><strong>Eastern gray squirrels</strong></a> (<em>Sciurus carolinensis</em>) — constant across Knoxville and Roberta canopy and small-town residential blocks</li>
        <li><a href="/georgia/roberta/squirrel-removal/"><strong>Fox squirrels</strong></a> (<em>Sciurus niger</em>) — routine residential calls across Crawford because of the heavy pine-hardwood and longleaf-pine remnant inventory; 2–2.5 lb, three color phases (rusty-red, salt-and-pepper, melanistic black)</li>
        <li><a href="/georgia/roberta/squirrel-removal/"><strong>Southern flying squirrels</strong></a> (<em>Glaucomys volans</em>) — nocturnal colonies in older Knoxville and Roberta attics</li>
        <li><a href="/georgia/roberta/bat-removal/"><strong>Big brown bats</strong></a> (<em>Eptesicus fuscus</em>) — long-established colonies in original masonry chimneys around the Knoxville Historic Courthouse and Old Knoxville Jail, many spanning many decades of continuous occupation</li>
        <li><a href="/georgia/roberta/bat-removal/"><strong>Evening bats</strong></a> (<em>Nycticeius humeralis</em>) in older Knoxville and Roberta housing</li>
        <li><a href="/georgia/roberta/bat-removal/"><strong>Brazilian free-tailed bats</strong></a> (<em>Tadarida brasiliensis</em>) — colonies that can number in the hundreds in some Crawford commercial buildings and US 80 corridor structures; significantly larger than residential big-brown colonies</li>
        <li><a href="/georgia/roberta/bat-removal/"><strong>Tricolored bats</strong></a> (<em>Perimyotis subflavus</em>) — federally listed under the ESA; documented in middle Georgia and may appear in pre-Civil War Knoxville chimney colonies, with federal compliance documentation required</li>
        <li><a href="/georgia/roberta/rat-removal/"><strong>Norway rats</strong></a> (<em>Rattus norvegicus</em>) — concentrated in Knoxville and Roberta historic-downtown commercial blocks and multi-structure rural-acreage outbuildings</li>
        <li><a href="/georgia/roberta/rat-removal/"><strong>Roof rats</strong></a> (<em>Rattus rattus</em>) — moved up the I-75 corridor through middle Georgia during the 2000s–2010s and now appear along the US 80 corridor between Roberta and the eastern county line</li>
        <li><a href="/georgia/roberta/"><strong>Virginia opossums</strong></a>, <a href="/georgia/roberta/"><strong>striped skunks</strong></a>, <strong>Eastern cottontail rabbits</strong>, <strong>nine-banded armadillos</strong> (firmly established countywide)</li>
        <li><strong>Coyotes</strong> — exceptionally high densities per unit of human population because of Crawford's small population and large undeveloped land base; routine pressure on rural homesteads and small-farm chicken coops</li>
        <li><strong>Beavers</strong> along the Flint River and its tributaries; dam-and-flooding work is seasonal</li>
        <li><strong>White-tailed deer</strong> — exceptional densities across Crawford's rural acreage and the Flint corridor; Crawford is among the densest residential-deer counties in middle Georgia per unit of human population</li>
        <li><strong>Feral hogs</strong> — firmly established across rural southern and western Crawford; agricultural damage seasonal</li>
        <li><a href="/georgia/roberta/"><strong>Snakes</strong></a> — <strong>Eastern rat snake</strong> (frequently mistaken for venomous), <strong>copperhead</strong> (along pine-hardwood remnant edges and rural-acreage properties), <strong>cottonmouth</strong> (concentrated along the Flint River corridor), and routine non-venomous brown and banded water snakes along the Flint</li>
        <li><strong>American alligators</strong> occasionally appear in the lower Flint River reaches — any encounter over 4 feet should be referred to Georgia DNR rather than handled privately</li>
        <li><strong>Gopher tortoises</strong> (<em>Gopherus polyphemus</em>) — state-listed; persist in southern Crawford sandhill remnants and cannot be moved or excluded without Georgia DNR coordination</li>
      </ul>

      <h2>Federally and State-Protected Species in Crawford County</h2>
      <p>The <a href="https://www.fws.gov/species/tricolored-bat-perimyotis-subflavus" target="_blank" rel="noopener"><strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>)</a> is federally listed under the Endangered Species Act and is documented across middle Georgia — encounters in pre-Civil War Knoxville chimney colonies require careful protocol: properties with a potential tricolored-bat colony must follow federal ESA guidance and confirm exclusion timing with the wildlife agency before work begins. <strong>Gopher tortoises</strong> in southern Crawford's sandhill and longleaf-pine remnants are protected under Georgia state law; they cannot be moved, excluded, or disturbed without state coordination. <strong>Bald eagles</strong> are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. <strong>Migratory birds</strong> — including Canada geese, hawks, owls, woodpeckers, and chimney swifts — are protected under the Migratory Bird Treaty Act and require federal permits for any active take; chimney swifts in particular nest seasonally in Knoxville's uncapped pre-1900 masonry chimneys and cannot be removed during the active nesting window. American alligators in the lower Flint reaches are protected under state law and federal ESA similarity-of-appearance provisions.</p>

      <h2>Typical Wildlife Removal Pricing in Crawford County</h2>
      <p>Pricing varies with species, property complexity, and the scope of exclusion work — these ranges reflect what most homeowners in the Knoxville, Roberta, and rural-acreage submarkets pay for completed work. Free phone estimates are standard once species and structure are identified.</p>
      <table class="pricing-table" style="width:100%;border-collapse:collapse;margin:18px 0;font-size:0.95rem;">
        <thead>
          <tr style="background:#f1f5f9;text-align:left;">
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Service</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Typical Range</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Raccoon trapping &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$300–$650</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Knoxville historic-district and Flint-corridor properties often run higher</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Fox &amp; gray squirrel removal &amp; exclusion</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$300–$700</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Fox squirrels on rural-acreage properties run 1.5–2× standard scope</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Bat colony exclusion (historic chimney)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,500–$4,000+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Pre-Civil War Knoxville chimneys; Georgia DNR recommends avoiding exclusion Apr 1–Jul 31 (flightless pups present)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Snake identification &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$150–$400 per visit</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Higher for confirmed venomous species (copperhead, cottonmouth on the Flint)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Rodent (Norway/roof rat) control</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$400–$1,200</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">US 80 corridor properties and multi-structure rural-acreage</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Attic decontamination &amp; remediation</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,000–$4,500</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Long-tenure Knoxville colonies produce larger guano-remediation scope</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Full home exclusion (multi-entry)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,500–$4,000+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Galvanized steel mesh, 1-year guarantee; historic-district properties run higher</td></tr>
        </tbody>
      </table>

      <h2>Local Authorities and Regulations</h2>
      <p>Crawford County wildlife removal is regulated at three levels. <strong><a href="https://crawfordcountyga.org/" target="_blank" rel="noopener">Crawford County government</a></strong> handles county-level services but does not respond to most nuisance wildlife calls — raccoons, squirrels, bats, snakes, beavers, coyotes, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong><a href="https://georgiawildlife.com/" target="_blank" rel="noopener">Georgia Department of Natural Resources, Wildlife Resources Division</a></strong>, which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Georgia DNR recommends avoiding bat exclusion during the bat maternity season — April 1 through July 31 — when flightless pups are present; this is a DNR recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window. Properties with a potential colony of the federally listed tricolored bat (<em>Perimyotis subflavus</em>) must additionally follow federal Endangered Species Act guidance and confirm exclusion timing with the wildlife agency. Federal protections also apply to all migratory birds, including chimney swifts in uncapped Knoxville chimneys. Gopher tortoises in southern Crawford sandhill habitat are protected under Georgia state law and require DNR coordination for any work that disturbs active burrows. American alligators in the lower Flint reaches and any encounter over 4 feet require Georgia DNR coordination. Every contractor in this directory operating in Crawford County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Crawford County, Georgia?',
        a: 'In Knoxville and Roberta wildlife removal calls across Crawford County, raccoons, Eastern gray and fox squirrels, Virginia opossums, big brown bats, Norway rats (in the small Knoxville and Roberta historic-downtown commercial blocks and rural-acreage outbuildings), and roof rats (along the US 80 corridor between Roberta and the eastern county line) make up the bulk of attic, crawlspace, and outbuilding intrusions. Snake calls — primarily Eastern rat snakes, copperheads in pine-hardwood remnants, and cottonmouths along the Flint River — are routine. Coyotes are firmly established countywide at densities per resident that exceed most middle-Georgia counties. Armadillos are routine residential calls. Larger species — exceptional white-tailed deer densities, feral hogs across rural acreage, gopher tortoises in southern sandhill remnants, and American alligators in the lower Flint reaches — fall under Georgia DNR Wildlife Resources Division management rather than the private wildlife removal industry.'
      },
      {
        q: 'Why are pre-Civil War Knoxville homes around the courthouse square so wildlife-prone?',
        a: 'Knoxville was established in 1822 alongside the county itself and is one of Georgia\'s oldest continuously-operating county seats. The pre-Civil War historic downtown surrounding the Knoxville Historic Courthouse and Old Knoxville Jail hosts an exceptionally intact inventory of pre-1900 housing for a small middle-Georgia county — original masonry chimneys without modern caps, hand-laid brick foundations with pointing failures, pre-modern wood soffits with corner separation, and brick-veneer separation where mortar has aged out. Multi-entry profiles (4–5 separate access points per property) are the rule on courthouse-square historic properties, not the exception. Big-brown-bat maternity colonies in original masonry chimneys are routinely many decades old by the time a homeowner first notices activity, and pre-Civil War chimney boxes can accumulate substantial guano deposits across that tenure that drive a much larger remediation scope than a recent-construction colony.'
      },
      {
        q: 'How does the Flint River affect Crawford County wildlife pressure?',
        a: 'The Flint River along Crawford\'s western boundary sustains a continuous bottomland-forest source population for raccoons, opossums, beavers, rat snakes, and — distinctively for middle Georgia — cottonmouths (Agkistrodon piscivorus). Cottonmouth densities along Crawford\'s Flint reaches reflect the slack-water backwater habitat the Flint preserves, which cottonmouths prefer. Riparian Crawford property along the Flint absorbs more cottonmouth encounter pressure than any non-river property elsewhere in the county. Most reported cottonmouths turn out to be misidentified non-venomous brown or banded water snakes — professional identification before removal is the safe and legal approach. American alligators occasionally appear in the lower Flint reaches; any encounter over 4 feet should be referred to Georgia DNR.'
      },
      {
        q: 'Why are fox squirrels so common in Crawford County?',
        a: 'Crawford County has one of the highest proportional fox squirrel (Sciurus niger) populations of any middle-Georgia county per unit of human population. The county\'s substantial undeveloped pine-hardwood and longleaf-pine remnant acreage is exactly the open-pine country with scattered mature hardwoods that fox squirrels need, and Crawford\'s small-town residential blocks sit directly adjacent to it. Fox squirrels are 2–2.5 lb (vs ~1 lb for grays), show three color phases routinely in middle Georgia (rusty-red, salt-and-pepper gray-brown, and full melanistic black), are slower-moving and more terrestrial than grays, and produce entry-point damage roughly 1.5–2× larger than gray-squirrel work. Rural-acreage Crawford properties and small-town residential edges in Roberta and Knoxville commonly see fox squirrels in routine residential calls — identification matters for trap sizing and exclusion scope.'
      },
      {
        q: 'Is wildlife removal regulated in Crawford County?',
        a: 'Yes. All commercial wildlife removal in Crawford County operates under Georgia DNR Wildlife Resources Division licensing. Georgia DNR requires every commercial wildlife trapper to hold a Trapping License, and for properties using lethal control, a Nuisance Wildlife Control Permit. Georgia DNR recommends avoiding bat exclusion during the April 1–July 31 maternity season, when flightless pups are present — a recommendation rather than a flat statutory ban, so a licensed Nuisance Wildlife Control Operator may perform necessary exclusion within that window. Properties with a potential federally listed tricolored bat (Perimyotis subflavus) colony must additionally follow federal ESA guidance and confirm timing with the wildlife agency. Migratory birds (Canada geese, owls, hawks, woodpeckers, chimney swifts) are federally protected. Gopher tortoises in southern Crawford sandhill habitat are protected under Georgia state law. Large game species — white-tailed deer, black bears, alligators, and feral hogs — fall under direct Georgia DNR management rather than the private removal industry. Every contractor in this directory operating in Crawford County holds the applicable state and federal credentials.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Crawford County?',
        a: 'For most species in middle Georgia, the best window for exclusion work is late summer through early spring — roughly September through March. For bats specifically, Georgia DNR recommends avoiding exclusion during the April 1–July 31 maternity season, when flightless pups are present; this is a DNR recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator can perform necessary exclusion during that window when warranted. Properties with a potential federally listed tricolored bat colony must additionally follow federal ESA guidance and confirm exclusion timing with the contractor and the wildlife agency before work begins. Raccoon exclusion is best handled outside the January–March mating window and the April–May non-volant pup window, with June–July maturation and the December low-pressure window the best scheduling targets; squirrels follow a similar twin-cycle pattern with calibrated month-by-month windows on the <a href="/georgia/roberta/squirrel-removal/">squirrel-removal page</a> and the <a href="/georgia/roberta/raccoon-removal/">raccoon-removal page</a>. Urgent intrusions can be addressed any time of year using one-way doors. Snake and rodent calls run year-round. Middle Georgia\'s mild winters keep wildlife active twelve months a year — call volume here never fully drops off the way it does in north Georgia.'
      },
      {
        q: 'How much does wildlife removal cost in Knoxville and Roberta?',
        a: 'Pricing varies significantly with species, property complexity, and the scope of exclusion work. A standard raccoon trapping-and-removal job runs $300–$650; Knoxville historic-district and Flint-corridor properties often run higher because of multi-entry chimney access and waterfront access pressure. Fox and gray squirrel removal with exclusion runs $300–$700, with fox-squirrel work on rural-acreage properties trending toward the upper end because of larger trap sizing and entry damage. Pre-Civil War Knoxville chimney bat colony exclusion — including federal tricolored-bat ESA compliance — runs $1,500–$4,000+, with long-tenure colonies (many decades) toward the top of that range because of accumulated guano remediation. Norway and roof rat control runs $400–$1,200; multi-structure rural-acreage properties (residence plus barns, sheds, equipment buildings) often need expanded plans rather than single-structure treatment. Full home exclusion with galvanized steel mesh and a 1-year guarantee runs $1,500–$4,000+. The most accurate way to get a number is a free phone consult.'
      },
      {
        q: 'What should I do if I see a cottonmouth along the Flint River in Crawford County?',
        a: 'Keep distance, do not approach, and document with photos from 8+ feet away if you can. Cottonmouths (Agkistrodon piscivorus) are present at higher densities along Crawford\'s Flint River reaches because the Flint preserves the slack-water backwater habitat they prefer. That said, most reported cottonmouth encounters across Crawford turn out to be misidentified non-venomous water snakes (Nerodia species — brown and banded water snakes), which are protected under Georgia state law and cannot legally be killed. Species identification before any removal attempt matters both legally and for safety. Call a licensed contractor with snake-identification experience; cottonmouth removal runs $150–$400 per visit. Self-attempts at handling are dangerous and unnecessary — and killing a misidentified non-venomous water snake is a Georgia state-law violation.'
      },
      {
        q: 'Are there protected species in Crawford County I should be aware of?',
        a: 'Yes — several. The federally listed tricolored bat (Perimyotis subflavus) is documented across middle Georgia and may appear in pre-Civil War Knoxville chimney colonies; properties with a potential tricolored-bat colony must follow federal ESA guidance and confirm exclusion timing with the wildlife agency before any work. Gopher tortoises (Gopherus polyphemus) in southern Crawford\'s sandhill and longleaf-pine remnants are protected under Georgia state law; active burrows cannot be disturbed, moved, or excluded without Georgia DNR coordination. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All migratory birds — including chimney swifts that nest seasonally in Knoxville\'s uncapped pre-1900 masonry chimneys — are protected under the Migratory Bird Treaty Act and cannot be removed during active nesting. American alligators in the lower Flint reaches are protected under state law and federal ESA similarity-of-appearance provisions. Georgia DNR recommends avoiding bat exclusion during the maternity season (April 1–July 31), when flightless pups are present.'
      },
      {
        q: 'Do raccoons come back after removal in Crawford County?',
        a: 'Yes — unless the exclusion work is complete. Trap-and-relocate without sealing entry points has a near-100% recurrence rate within weeks, because the property is still broadcasting access cues (open soffit corners, missing chimney caps, gaps in foundation vents) to neighboring raccoons. Effective Crawford raccoon work pairs trapping with structural exclusion: one-way doors on confirmed entry points, galvanized steel mesh on chimney chases, and sealed soffit returns. With full multi-entry exclusion, recurrence drops to under 10% within the first year. Flint River corridor properties and rural-acreage homesteads are exceptions — the permanent bottomland source population means even fully sealed homes see new pressure from new individuals, so annual inspection is recommended. Multi-structure rural properties (residence plus barns, sheds, equipment buildings, chicken coops) generally need every structure inspected, not just the main house.'
      },
      {
        q: 'What should I do if I hear scratching in my attic?',
        a: 'Scratching in the attic almost always means raccoons, squirrels, or rats — and the specific sound pattern is diagnostic. Heavy, slow scratching with thumps usually means raccoons (most active at dusk and dawn). Fast, light scratching during the day points to gray or fox squirrels — fox squirrels are common on rural-acreage Crawford properties and are larger and slower-moving than grays. Rhythmic scratching after dark with occasional brief gliding sounds is flying squirrels, more common in older Knoxville and Roberta attics than most homeowners realize. Steady scurrying or chewing at night, especially in walls or near soffit lines, is most often rats. Do not enter the attic yourself, do not set poison (poisoned animals die in the structure and cause weeks of odor remediation work), and do not try to block the entry hole before the animal is out. Call a licensed wildlife removal contractor for an inspection — Crawford County professionals routinely identify the species in under 15 minutes from sound, droppings, and entry-point evidence, and can scope humane removal plus exclusion in one visit.'
      }
    ];

  } else if (countyName === 'Spalding County') {
    heroIntro = `Same-day Griffin wildlife removal across Spalding County — including Sunny Side, Orchard Hill, Experiment, East Griffin, and the rural-acreage edges along the Cabin Creek and Towaliga River drainages. Licensed under Georgia DNR.`;

    blockA = `Spalding County sits in the south metropolitan Atlanta exurban arc — about 40 miles south of downtown Atlanta along the US 19/41 corridor, with the I-75 corridor running through Henry County immediately to the north. With a county population of ${county.population.toLocaleString()}, Spalding combines the county seat of <a href="/georgia/griffin/"><strong>Griffin</strong></a> (population ~22,000, nicknamed "The Iris City"), the smaller incorporated communities of <strong>Sunny Side</strong> and <strong>Orchard Hill</strong>, the CDPs of <strong>Experiment</strong> and <strong>East Griffin</strong>, and substantial rural-residential acreage on the surrounding Piedmont rolling-hill landscape. Griffin wildlife removal demand is shaped by three geographic features specific to this county: the substantial pre-1900 historic-downtown core around the <strong>Spalding County Courthouse</strong> square, the <strong>University of Georgia Griffin Campus</strong> agricultural research and education center on the city's south side, and the US 19/41 corridor commercial cluster through Griffin and Sunny Side.</p><p>Geographically, Spalding sits at an unusual watershed division — the western half of the county lies in the <strong>Flint River basin</strong> (the Apalachicola-Chattahoochee-Flint system draining south toward the Florida panhandle), and the eastern half lies in the <strong>Ocmulgee River basin</strong> (the Altamaha system draining southeast toward the Atlantic). The divide runs roughly through Sunny Side, Griffin, and Orchard Hill. The <strong>Towaliga River</strong> — which continues south through Butts County's Indian Springs State Park — has its headwaters in southern Spalding, and the <strong>Cabin Creek</strong> and <strong>Big Cabin Creek</strong> tributary corridors drain the rest of the county. These watershed features sustain the county's beaver, otter, watersnake, and waterfowl populations and feed Spalding County wildlife removal calls from properties adjacent to the corridor edges.</p><p>Griffin was incorporated in ${county.established} (the same year Spalding County itself was formed from parts of Fayette, Henry, and Pike counties) and named for Lewis Lawrence Griffin, the first president of the Macon and Western Railroad, who bought 800 acres in 1840 and developed the city around a grid of wide boulevards. Griffin played a substantial role in the Civil War — <strong>Camp Stephens</strong> served as a Confederate mobilization site, the <strong>Lewis Mills House</strong> (Greek Revival, c. 1852) served as a Confederate hospital, and the <strong>Stonewall Confederate Cemetery</strong> in Griffin holds remains collected from the battles of Atlanta and Jonesboro. Unlike many central-Georgia courthouse squares burned during Sherman's March to the Sea, Griffin's historic downtown survived intact — and the resulting pre-1900 housing inventory along the <strong>Griffin Commercial Historic District</strong> (eight city blocks on the National Register of Historic Places, plus 16 individual structures additionally listed) is unusually preserved. Original masonry chimneys without modern caps, hand-laid brick foundations, pre-modern wood soffits, and brick-veneer construction are the rule across this submarket, producing the same multi-entry residential profiles and multi-decade big-brown-bat chimney colony establishment that define wildlife work in similar central-Georgia historic towns.`;

    blockB = `Three distinct geographic features shape residential wildlife pressure across Spalding County — each producing a different call submarket.</p><h3>Pre-1900 Griffin Historic-Downtown Bat and Multi-Entry Profile</h3><p>Griffin's pre-1900 housing around the Spalding County Courthouse square and the surrounding Griffin Commercial Historic District hosts multi-decade big brown bat (<em>Eptesicus fuscus</em>) maternity colonies in original masonry chimneys. Daughters return to natal roosts to whelp, so colony memory persists across decades and across changes in property ownership. The same architectural era — original masonry, pre-modern wood soffits, brick-veneer separation, recessed gable louvers without screen backing — produces multi-entry residential profiles of 4–5 separate access points per property across the historic-district blocks. The <strong>Lewis Mills House</strong> (c. 1852), the <strong>Bailey-Tebault House</strong> (early 1860s), and the surrounding antebellum and Victorian residential stock all share that single architectural era and the structural-entry pattern that comes with it.</p><h3>UGA Griffin Campus Source Habitat</h3><p>The <strong>UGA Griffin Campus</strong> on the south side of Griffin preserves substantial mature canopy across its research and education footprint — turfgrass research plots, peach research orchards, blueberry research, and a 26-hectare research and education garden. That preserved acreage sustains continuous source populations of raccoons, opossums, Eastern gray squirrels, big brown bats, and snakes that disperse into adjacent Griffin residential blocks year-round. Properties on the south side of Griffin, particularly those backing to the UGA Griffin acreage, absorb the heaviest source pressure. Fox squirrels (<em>Sciurus niger</em>) appear in residential calls because of the campus's mature pine-and-hardwood mix.</p><h3>US 19/41 Corridor Rodent Pressure</h3><p>The US 19/41 commercial corridor through Griffin and Sunny Side — restaurant clusters, hotel waste streams, and gas-station and fast-food clusters along the older state-highway alternative to I-75 — sustains Norway rat (<em>Rattus norvegicus</em>) populations year-round. Commercial density is lower than the I-75 corridor through Henry County to the north, but the rats are firmly established and disperse into adjacent residential blocks. Roof rats (<em>Rattus rattus</em>) have moved up the corridor through central Georgia and are present in Griffin and Sunny Side subdivision canopy.`;

    blockC = `Service coverage spans all of Spalding County including ${top4cities}, plus the unincorporated communities of Experiment, East Griffin, Sun Valley Heights, and the surrounding rural-residential acreage along the Cabin Creek, Big Cabin Creek, and Towaliga River drainages. The combination of Griffin's pre-1900 historic-downtown housing inventory, the UGA Griffin Campus research-and-education-center acreage, the US 19/41 corridor commercial cluster, and the rural-residential southern Spalding belt — combined with the year-round wildlife activity that defines central Georgia — means contractors here handle a continuous mix of historic-attic bat exclusion, UGA-campus-adjacent raccoon and squirrel work, US 19/41 corridor rodent control, and rural-residential coyote and snake work.`;

    metaTitle = `Spalding County Wildlife Removal, GA | Griffin Same-Day`;
    metaDescription = `Licensed Griffin wildlife removal across Spalding County, GA. Pre-1900 historic-downtown bat exclusion, UGA Griffin Campus raccoon work, US 19/41 corridor rats.`;
    heroImage = {
      src: '/images/hero8.webp',
      alt: 'Wildlife removal in Spalding County, Georgia — licensed Griffin-area contractor serving the Griffin Commercial Historic District, UGA Griffin Campus, Sunny Side, and Orchard Hill',
      width: 1440,
      height: 1920,
      caption: 'Spalding County wildlife removal — Griffin, Sunny Side, Orchard Hill, Experiment, and East Griffin.',
    };

    geo = { lat: 33.2468, lon: -84.2641 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Spalding_County,_Georgia',
      'https://en.wikipedia.org/wiki/Griffin,_Georgia',
    ];
    lastUpdated = '2026-05-23';

    pricing = [
      { name: 'Raccoon trapping & removal',                minPrice: 300,  maxPrice: 650,  notes: 'Historic-district properties often run higher because of multi-entry chimney access' },
      { name: 'Squirrel removal & exclusion',              minPrice: 250,  maxPrice: 550,  notes: 'Includes one-way doors and sealing of identified entry points' },
      { name: 'Bat colony exclusion (historic chimney)',   minPrice: 1200, maxPrice: 3500, notes: 'Pre-1900 Griffin chimneys; standard exclusion window August–March (April–July maternity restricted)' },
      { name: 'Snake identification & removal',            minPrice: 150,  maxPrice: 350,  notes: 'Higher for confirmed venomous species (copperhead)' },
      { name: 'Rodent (Norway / roof rat) control',        minPrice: 400,  maxPrice: 1200, notes: 'US 19/41 corridor commercial-adjacent properties often need expanded-perimeter plans' },
      { name: 'Attic decontamination & remediation',       minPrice: 1000, maxPrice: 4500, notes: 'Insulation removal, HEPA sanitization, damage repair' },
      { name: 'Full home exclusion (multi-entry)',         minPrice: 1500, maxPrice: 4000, notes: 'Galvanized steel mesh, 1-year guarantee' },
    ];

    neighboringCounties = [
      { name: 'Henry County',      slug: 'henry-county',      anchor: 'Henry County wildlife removal',     blurb: 'directly north, along the US 19/41 and I-75 corridors' },
      { name: 'Butts County',      slug: 'butts-county',      anchor: 'Butts County wildlife services',    blurb: 'to the east, including Jackson and Lake Jackson' },
      { name: 'Lamar County',      slug: 'lamar-county',      anchor: 'Lamar County animal removal',       blurb: 'to the southeast, along the Towaliga River corridor' },
      { name: 'Pike County',       slug: 'pike-county',       anchor: 'Pike County wildlife removal',      blurb: 'to the south, toward Zebulon' },
      { name: 'Upson County',      slug: 'upson-county',      anchor: 'Upson County wildlife services',    blurb: 'to the southwest, toward Thomaston and the Flint River' },
      { name: 'Meriwether County', slug: 'meriwether-county', anchor: 'Meriwether County animal removal',  blurb: 'to the west, along the Flint River drainage' },
      { name: 'Fayette County',    slug: 'fayette-county',    anchor: 'Fayette County wildlife removal',   blurb: 'to the northwest, toward Fayetteville and Peachtree City' },
    ];

    extendedBody = `
      <aside class="answer-box" style="background:#f1f5f9;border-left:4px solid #2e7d32;padding:18px 22px;margin:0 0 28px;border-radius:0 8px 8px 0;">
        <h3 style="margin:0 0 10px;font-size:1.1rem;color:#1b5e20;">Quick Answer — Wildlife Removal in Spalding County, GA</h3>
        <p style="margin:0;font-size:0.95rem;line-height:1.55;">Spalding County wildlife removal is handled by licensed contractors serving Griffin, Sunny Side, Orchard Hill, Experiment, East Griffin, and the surrounding rural acreage. Core services include raccoon removal, squirrel exclusion, pre-1900 Griffin chimney bat exclusion, snake removal, US 19/41 corridor rodent control, attic remediation, and humane trapping. All work is licensed under Georgia DNR Wildlife Resources Division and typically scheduled same-day. Griffin — the county seat and the historic-downtown core around the Spalding County Courthouse — generates the highest call volume because of its pre-1900 housing density and proximity to the UGA Griffin Campus source habitat.</p>
      </aside>

      <h2>About Spalding County and the Griffin Historic Core</h2>
      <p>Spalding County occupies a transitional position in the central Georgia <strong>Piedmont uplands</strong>, sitting at the southern fringe of the Atlanta metropolitan area along the US 19/41 corridor — about 40 miles south of downtown Atlanta and 60 miles northwest of Macon-Bibb. The county is split between two of the South's major watersheds: the western half drains into the <strong>Flint River basin</strong> (Apalachicola-Chattahoochee-Flint system) and the eastern half drains into the <strong>Ocmulgee River basin</strong> (Altamaha system), with the divide running roughly through Sunny Side, Griffin, and Orchard Hill. The <strong>Towaliga River</strong> — which flows south through Butts County's Indian Springs State Park — has its headwaters in southern Spalding, and <strong>Cabin Creek</strong> and <strong>Big Cabin Creek</strong> tributary corridors drain the rest of the county.</p>

      <p>The county was created in ${county.established} from parts of Fayette, Henry, and Pike counties and named for U.S. senator and representative Thomas Spalding. Griffin — the county seat — was developed by Lewis Lawrence Griffin, the first president of the Macon and Western Railroad, who bought 800 acres in 1840 and laid out the city around a grid of wide boulevards. Griffin's <strong>Civil War history</strong> is substantial: Camp Stephens served as a Confederate mobilization site, the Lewis Mills House (c. 1852) served as a Confederate hospital, and the <strong>Stonewall Confederate Cemetery</strong> in Griffin holds remains collected from the battles of Atlanta and Jonesboro. Unlike many central-Georgia courthouse squares burned during Sherman's March to the Sea, Griffin's historic downtown survived intact — giving the city an unusually preserved pre-1900 housing inventory that drives the local wildlife-removal call profile today.</p>

      <h3>Griffin Commercial Historic District and Pre-1900 Housing</h3>
      <p>The <strong>Griffin Commercial Historic District</strong> covers eight city blocks listed on the <strong>National Register of Historic Places</strong>, with 16 individual structures additionally listed. Pre-1900 antebellum and Victorian residential properties — including the <strong>Lewis Mills House</strong> (Greek Revival, c. 1852) and the <strong>Bailey-Tebault House</strong> (Greek Revival, early 1860s) — share a single architectural era that produces consistent wildlife-entry patterns: original masonry chimneys without modern caps, hand-laid brick foundations with century-plus mortar weathering, pre-modern wood soffits with corner separation, and brick-veneer construction. The same conditions that make these homes architecturally valuable also make them textbook habitat for big brown bat maternity colonies and multi-entry raccoon and squirrel work.</p>

      <h3>University of Georgia Griffin Campus</h3>
      <p>The <strong>UGA Griffin Campus</strong> on the south side of Griffin operates as a major agricultural research and education center under the University of Georgia College of Agricultural and Environmental Sciences. The campus preserves substantial mature canopy and habitat — turfgrass research plots, peach research orchards, blueberry research operations, and a 26-hectare research and education garden — that sustains continuous source populations of raccoons, opossums, Eastern gray and fox squirrels, big brown bats, and snakes. Griffin residential blocks on the south side, particularly those backing to the UGA Griffin acreage, see the heaviest source pressure year-round.</p>

      <h2>Wildlife Common to Spalding County</h2>
      <p>Spalding residents most frequently call about animals dispersing from Griffin's pre-1900 historic-downtown housing, the UGA Griffin Campus acreage, the US 19/41 corridor commercial cluster, and the surrounding rural-residential acreage:</p>
      <ul class="tips-list">
        <li><a href="/georgia/griffin/raccoon-removal/"><strong>Raccoons</strong></a> (<em>Procyon lotor</em>) — heaviest densities in Griffin pre-1900 historic-downtown housing and along the UGA Griffin Campus south-side residential edge</li>
        <li><a href="/georgia/griffin/squirrel-removal/"><strong>Eastern gray squirrels</strong></a> (<em>Sciurus carolinensis</em>) — constant across Griffin's pre-1900 historic-downtown housing and the suburban canopy throughout the county</li>
        <li><a href="/georgia/griffin/squirrel-removal/"><strong>Fox squirrels</strong></a> (<em>Sciurus niger</em>) — appear in residential calls because of the UGA Griffin Campus mature pine-and-hardwood acreage and the rural-residential southern Spalding belt</li>
        <li><a href="/georgia/griffin/squirrel-removal/"><strong>Southern flying squirrels</strong></a> in older Griffin housing</li>
        <li><a href="/georgia/griffin/bat-removal/"><strong>Big brown bats</strong></a> (<em>Eptesicus fuscus</em>) — long-established colonies in original masonry chimneys around the Griffin Commercial Historic District and the Spalding County Courthouse square</li>
        <li><a href="/georgia/griffin/bat-removal/"><strong>Evening bats</strong></a> (<em>Nycticeius humeralis</em>) in older Griffin housing and Sunny Side rural-residential outbuildings</li>
        <li><a href="/georgia/griffin/bat-removal/"><strong>Tricolored bats</strong></a> (<em>Perimyotis subflavus</em>) — federally proposed for listing; documented in central Georgia and may appear in pre-1900 Griffin chimney colonies</li>
        <li><a href="/georgia/griffin/rat-removal/"><strong>Norway rats</strong></a> (<em>Rattus norvegicus</em>) — concentrated in US 19/41 commercial-corridor restaurant blocks through Griffin and Sunny Side</li>
        <li><a href="/georgia/griffin/rat-removal/"><strong>Roof rats</strong></a> (<em>Rattus rattus</em>) — established along the US 19/41 corridor through Griffin and Sunny Side subdivision canopy</li>
        <li><a href="/georgia/griffin/"><strong>Virginia opossums</strong></a>, <a href="/georgia/griffin/"><strong>striped skunks</strong></a>, <strong>Eastern cottontail rabbits</strong>, <strong>nine-banded armadillos</strong> (firmly established across rural-edge Spalding)</li>
        <li><strong>Coyotes</strong> — established across the county, with the highest densities along the rural-residential southern Spalding belt and the Cabin Creek and Towaliga River corridor edges</li>
        <li><strong>White-tailed deer</strong> — high densities along the Cabin Creek and Towaliga River drainage corridors plus the UGA Griffin Campus mature canopy</li>
        <li><strong>Feral hogs</strong> — occur in southern Spalding rural acreage</li>
        <li><a href="/georgia/griffin/"><strong>Snakes</strong></a> — Eastern rat snake (the most common and most often misidentified), copperhead (along wooded edges and the Cabin Creek and Towaliga corridors), and the occasional brown watersnake along stream corridors</li>
      </ul>

      <h2>Federally Protected Species in Spalding County</h2>
      <p>The <a href="https://www.fws.gov/species/tricolored-bat-perimyotis-subflavus" target="_blank" rel="noopener"><strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>)</a> is federally proposed for listing under the Endangered Species Act and is documented in central Georgia — encounters in pre-1900 Griffin chimney colonies require careful protocol. <strong>Migratory birds</strong> — including Canada geese, hawks, owls, woodpeckers, and chimney swifts — are protected under the Migratory Bird Treaty Act and require federal permits for any active take.</p>

      <h2>Service Coverage in Spalding County</h2>
      <p>Service spans every community and corridor in Spalding County. Highest call volume comes from Griffin's pre-1900 historic-downtown housing around the Spalding County Courthouse, the UGA Griffin Campus south-side residential edge, the US 19/41 corridor commercial properties, and the rural-residential southern Spalding acreage:</p>
      <ul class="tips-list">
        <li><strong>Griffin</strong> — county seat, pre-1900 historic-downtown core, UGA Griffin Campus, US 19/41 corridor</li>
        <li><strong>Sunny Side</strong> — small incorporated community along the US 19/41 corridor on the northern Spalding boundary</li>
        <li><strong>Orchard Hill</strong> — small incorporated community in southern Spalding, surrounded by rural-residential acreage</li>
        <li><strong>Experiment</strong> — unincorporated CDP, historic temperance-colony origin</li>
        <li><strong>East Griffin</strong> — unincorporated CDP on Griffin's eastern edge</li>
        <li><strong>Sun Valley Heights</strong>, the Cabin Creek drainage edges, and the surrounding rural-residential acreage</li>
      </ul>

      <h2>Typical Wildlife Removal Pricing in Spalding County</h2>
      <p>Pricing varies with species, property complexity, and the scope of exclusion work — these ranges reflect what most homeowners in the Griffin and Spalding submarkets pay for completed work. Free phone estimates are standard once species and structure are identified.</p>
      <table class="pricing-table" style="width:100%;border-collapse:collapse;margin:18px 0;font-size:0.95rem;">
        <thead>
          <tr style="background:#f1f5f9;text-align:left;">
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Service</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Typical Range</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Raccoon trapping &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$300–$650</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Historic-district properties often run higher because of multi-entry chimney access</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Squirrel removal &amp; exclusion</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$250–$550</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Includes one-way doors and sealing of identified entry points</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Bat colony exclusion (historic chimney)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,200–$3,500+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Pre-1900 Griffin chimneys; standard window August–March (April–July maternity restricted)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Snake identification &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$150–$350 per visit</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Higher for confirmed venomous species (copperhead)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Rodent (Norway/roof rat) control</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$400–$1,200</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">US 19/41 corridor commercial-adjacent properties may need expanded-perimeter plans</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Attic decontamination &amp; remediation</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,000–$4,500</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Insulation removal, HEPA sanitization, damage repair</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Full home exclusion (multi-entry)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,500–$4,000+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Galvanized steel mesh, 1-year guarantee</td></tr>
        </tbody>
      </table>

      <h2>Spalding County Animal Services vs Private Wildlife Removal — What's Free and What Isn't</h2>
      <p>Spalding County residents often call <strong>Spalding County Animal Services</strong> first when they have a wildlife problem, only to find that animal services handles domestic-animal complaints (stray dogs, cat bites, leash-law issues) and does not respond to nuisance wildlife in attics, chimneys, walls, or yards. Knowing the right contact for each situation saves a call and gets the right people to the property faster:</p>
      <ul class="tips-list">
        <li><strong>Domestic-animal issues</strong> (stray dog, cat bite, leash complaint) — <strong>Spalding County Animal Services</strong>, 105 Justice Blvd, Griffin GA 30224 — <strong>(770) 467-4772</strong>. Free.</li>
        <li><strong>Injured or orphaned wildlife</strong> (fawn, fallen baby bird, sick raccoon) — a permitted Georgia DNR wildlife rehabilitator. Free or donation-based.</li>
        <li><strong>Rabies-vector exposure</strong> (a bat found in a bedroom, a bite or scratch from any mammal) — your physician or veterinarian, and the Georgia Department of Public Health for confirmed exposures. Insurance-billed.</li>
        <li><strong>Nuisance wildlife removal and exclusion</strong> (raccoons in the chimney, bats in the attic, squirrels chewing wires, snakes in the yard) — a licensed private contractor. Paid service.</li>
        <li><strong>Wildlife in immediate public-safety situation</strong> (rabid animal in public area, dangerous-wildlife emergency) — <strong>Griffin Police Department</strong> non-emergency at <strong>(770) 229-6450</strong> for triage, or 911 for active emergencies.</li>
        <li><strong>State-level wildlife questions, regulations, or licensing</strong> — <strong>Georgia DNR Wildlife Resources Division</strong> (<a href="https://georgiawildlife.com/" target="_blank" rel="noopener">georgiawildlife.com</a>). Free.</li>
      </ul>

      <h2>Local Authorities and Regulations</h2>
      <p>Wildlife removal in Spalding County operates within a multi-level regulatory framework. <strong><a href="https://www.spaldingcounty.com/" target="_blank" rel="noopener">Spalding County government</a></strong> handles county-level services but does not respond to most nuisance wildlife calls — raccoons, squirrels, bats, snakes, beavers, coyotes, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong><a href="https://georgiawildlife.com/" target="_blank" rel="noopener">Georgia Department of Natural Resources, Wildlife Resources Division</a></strong>, which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. Federal protections apply to bats during maternity periods (April–July exclusion restrictions per Georgia DNR guidance), all migratory birds, and the federally proposed tricolored bat. Every contractor in this directory operating in Spalding County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Spalding County, Georgia?',
        a: 'Raccoons in Griffin pre-1900 historic-downtown housing and along the UGA Griffin Campus south-side residential edge top the call volume. Eastern gray squirrels follow across the city\'s mature canopy; fox squirrels appear on the campus edge and in the rural-acreage southern Spalding belt. Pre-1900 antebellum and Victorian chimneys around the Griffin Commercial Historic District host long-established big brown bat maternity colonies. Norway rats concentrate along the US 19/41 commercial corridor through Griffin and Sunny Side; roof rats are present in the older intown subdivision canopy. Coyotes are firmly established in southern Spalding and along the Cabin Creek and Towaliga drainage corridors. Snake calls — primarily Eastern rat snake with occasional copperhead along wooded edges and the creek corridors — round out the routine workload. Larger species (white-tailed deer, feral hogs, the occasional black bear passing through) fall under direct Georgia DNR Wildlife Resources Division management rather than the private removal industry.'
      },
      {
        q: 'How do I know what animal is in my attic?',
        a: 'Sound and timing are the fastest clues. Heavy, deliberate footfall heard at dusk and roughly forty-five minutes before sunrise — slow enough to make out individual steps — usually means a raccoon, often in a pre-1900 Griffin chimney. Quick scampering during daylight hours points to squirrels (Eastern gray, or fox squirrels on south-side properties adjacent to the UGA Griffin Campus). Faint scratching or gnawing after dark in walls and ceilings is typically rats or southern flying squirrels. Bats are nearly silent in the structure itself but may give themselves away by a soft chittering at the chimney at summer dusk, or by emerging at last light. A licensed inspection plus dropping morphology confirms the species.'
      },
      {
        q: 'There\'s an animal in my house right now — what should I do?',
        a: 'Don\'t try to handle or chase it. Open an exterior door or window along the route the animal is most likely to use to leave, then close the door of every other room so the animal can\'t move deeper into the structure. If it\'s a bat, note whether anyone in the household — especially a child, an intoxicated adult, or someone who was sleeping — may have had unnoticed contact, because that scenario is treated as presumptive rabies exposure and the bat should be safely captured (without damage to the head) and submitted to the Georgia Public Health Laboratory for rabies testing. Then call a licensed Spalding County contractor; same-day response is standard.'
      },
      {
        q: 'What should I do if I hear scratching in my attic?',
        a: 'Scratching in the attic almost always means raccoons, squirrels, or rats — and the specific sound pattern is diagnostic. Heavy, slow scratching with thumps usually means raccoons (most active at dusk and dawn). Fast, light scratching during the day points to squirrels. Steady scurrying or chewing at night, especially in walls or near soffit lines, is most often rats. Do not enter the attic yourself, do not set poison (poisoned animals die in the structure and cause weeks of odor remediation work), and do not try to block the entry hole before the animal is out (mothers will tear through drywall to reach trapped pups). Call a licensed wildlife removal contractor for an inspection — Spalding County professionals routinely identify the species in under 15 minutes from sound, droppings, and entry-point evidence.'
      },
      {
        q: 'Do raccoons and squirrels come back after removal?',
        a: 'Yes — unless the exclusion work is complete. Trap-and-relocate without sealing entry points has a near-100% recurrence rate within weeks, because the property is still broadcasting access cues (open soffit corners, missing chimney caps, gaps in foundation vents) to neighboring raccoons and squirrels. Effective Spalding County exclusion pairs trapping with structural exclusion: one-way doors on confirmed entry points, galvanized steel mesh on chimney chases, sealed soffit returns, and ridge-vent reinforcement. With full multi-entry exclusion, recurrence drops to under 10% within the first year. Pre-1900 Griffin historic-district properties typically require deeper structural scope because of the multi-entry-point profile that comes with the era\'s original masonry and pre-modern wood construction.'
      },
      {
        q: 'Does Spalding County Animal Services handle wildlife? What\'s free vs paid?',
        a: 'Spalding County Animal Services (105 Justice Blvd, Griffin, GA 30224 — <strong>(770) 467-4772</strong>) handles domestic-animal complaints — stray dogs, cat bites, leash-law issues — and does not respond to nuisance wildlife in attics, chimneys, walls, or yards. Knowing the right contact for each situation saves a call. Free public services: Spalding County Animal Services for domestic-animal issues; Georgia DNR Wildlife Resources Division (<a href="https://georgiawildlife.com/" target="_blank" rel="noopener">georgiawildlife.com</a>) for licensing and regulatory questions; a permitted Georgia DNR wildlife rehabilitator for injured or orphaned wildlife. Paid private services: licensed wildlife contractors handle removal, exclusion, decontamination, and damage repair. For immediate public-safety wildlife situations, Griffin Police Department non-emergency at <strong>(770) 229-6450</strong> can triage, or 911 for active emergencies.'
      },
      {
        q: 'Does homeowners insurance cover wildlife damage in Georgia?',
        a: 'Most Georgia homeowners policies do not cover the cost of removing the animal itself — that\'s classified as a pest or maintenance item. They often do cover resulting damage when it\'s sudden and the policy includes the relevant peril: chewed wiring, damaged insulation, torn shingles or soffits, and contamination cleanup are commonly covered when documented as caused by the wildlife event. Keep photos of every entry point and damaged area, plus the contractor\'s inspection report — the report\'s documentation of species and damage scope is what carriers usually ask for. Coverage varies by carrier and policy; call your agent with the inspection report in hand before assuming either direction.'
      },
      {
        q: 'How much does wildlife removal cost in Griffin and Spalding County?',
        a: 'Pricing varies with species, property complexity, and the scope of exclusion work. A standard raccoon trapping-and-removal job runs $300–$650; historic-district properties around the Spalding County Courthouse square often run higher because of multi-entry chimney access. Squirrel removal with exclusion runs $250–$550. Pre-1900 Griffin chimney bat colony exclusion — including federal tricolored-bat compliance — runs $1,200–$3,500+. Norway and roof rat control runs $400–$1,200; US 19/41 corridor commercial-adjacent properties often need expanded-perimeter plans rather than single-property treatment. Full home exclusion with galvanized steel mesh and a 1-year guarantee runs $1,500–$4,000+. Attic decontamination after a long-established colony can add $1,000–$4,500. Phone consultations and on-site estimates are free.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Spalding County?',
        a: 'For most species in central Georgia, the best window for exclusion work is late summer through early spring — roughly August through March. Bat exclusion in particular must be scheduled outside the maternity restriction (April 1 through July 31 per Georgia DNR\'s published guidance) to avoid trapping non-flying pups inside; licensed Nuisance Wildlife Control Operators can also perform maternity-period exclusion using kit-aware protocols when a structural emergency requires it. Squirrel and raccoon exclusion is best handled outside their main denning seasons (February through April for both species in central Georgia), though urgent intrusions can be addressed any time of year using one-way doors. Snake and rodent calls run year-round. Central Georgia\'s mild winters keep wildlife active twelve months a year — call volume here never fully drops off.'
      },
      {
        q: 'Is wildlife removal regulated in Spalding County?',
        a: 'Yes. All commercial wildlife removal in Spalding County operates under Georgia DNR Wildlife Resources Division licensing. Georgia DNR requires every commercial wildlife trapper to hold a Trapping License, and for properties using lethal control, a Nuisance Wildlife Control Permit. Federal protections apply to bats during the April–July maternity restriction window, all migratory birds (Canada geese, owls, hawks, woodpeckers, chimney swifts), and the federally proposed-for-listing tricolored bat documented in central Georgia. Every contractor in this directory operating in Spalding County holds the applicable state and federal credentials.'
      },
      {
        q: 'Are bats protected in Georgia?',
        a: 'Yes. All bat species in Georgia are protected by state law, and the federally proposed-for-listing tricolored bat (Perimyotis subflavus) carries additional federal protection under the Endangered Species Act. Georgia DNR restricts active bat exclusion during the maternity season (April 1 through July 31, per published guidance) to prevent non-flying pups from being trapped inside structures. The standard legal exclusion window is August through March; licensed Nuisance Wildlife Control Operators can also perform maternity-period exclusion using kit-aware protocols when a structural emergency requires it. Bat work in Spalding County uses one-way exit devices — trapping bats is illegal. A licensed contractor inspects the structure, schedules exclusion in a legal window, and seals entry points only after the colony has exited.'
      }
    ];

  } else if (countyName === 'Jasper County') {
    blockA = `Jasper County sits in Georgia's Piedmont region between Macon and Atlanta, with Monticello as its county seat and rural communities like Shady Dale spread across roughly 370 square miles of farmland, hardwood forest, and lake-adjacent property near the Ocmulgee River and Lake Jackson. This mix of agricultural land, dense tree cover, and waterfront homes gives wildlife abundant cover and easy access to attics, crawlspaces, barns, and outbuildings — making professional wildlife removal a year-round need for Jasper County homeowners.`;

    blockB = `Homeowners across Jasper County most often call about raccoons, squirrels, and bats getting into attics and chimneys, along with snakes around foundations and outbuildings, opossums and skunks under decks and sheds, and rats in walls and crawlspaces. Rural and lake-adjacent properties also see groundhogs, moles, and armadillos digging through lawns and gardens, plus birds nesting in vents and eaves. Each species requires different trapping, exclusion, and remediation methods, which is why a licensed local contractor familiar with Jasper County's terrain handles removal far more effectively than DIY attempts.`;

    blockC = `Wildlife removal service covers all of Jasper County, including Monticello and Shady Dale, plus the surrounding rural routes, lake communities, and farm properties throughout the county. Whether the problem is in a historic home near the Monticello square, a newer build on the outskirts, or a barn or outbuilding on acreage, the assigned local contractor provides same-day and emergency response across the entire county.`;

    metaTitle = `Wildlife Removal Jasper County GA | Same-Day & Humane`;
    metaDescription = `Wildlife removal in Jasper County, GA. Licensed, insured, same-day and 24/7 emergency service for raccoons, squirrels, bats, snakes and more in Monticello, Shady Dale and across the county. Free estimate.`;

  } else if (countyName === 'Houston County') {
    heroIntro = `Same-day Warner Robins and Perry wildlife removal across Houston County — including Centerville, Bonaire, Kathleen, and the rural acreage around Robins Air Force Base and the Ocmulgee River. Licensed under Georgia DNR.`;

    blockA = `Houston County sits in middle Georgia south of the geological Fall Line, on the Coastal Plain directly along the <strong>I-75 corridor</strong> about 20 miles south of Macon-Bibb. With a county population of ${county.population.toLocaleString()}, Houston pairs the antebellum county seat of <a href="/georgia/perry/"><strong>Perry</strong></a>, on the southern half of the county, with its largest city, <a href="/georgia/warner-robins/"><strong>Warner Robins</strong></a>, on the northern half — a city effectively built around <strong>Robins Air Force Base</strong>, the region's major employer and the engine behind Houston's dense post-WWII suburban housing. The smaller communities of <a href="/georgia/centerville/"><strong>Centerville</strong></a>, <a href="/georgia/bonaire/"><strong>Bonaire</strong></a>, and <a href="/georgia/kathleen/"><strong>Kathleen</strong></a> fill in around them, with substantial rural and agricultural acreage covering the southern and eastern reaches of the county.</p><p>Houston's wildlife removal call profile is shaped by that sharp split between suburb and countryside. Warner Robins and Centerville are overwhelmingly post-1942 subdivision housing, and the bulk of the county's raccoon, squirrel, and rat attic work comes from this established suburban stock. Perry's housing divides between an antebellum and Victorian historic-downtown core around the courthouse square and 1990s–2010s subdivision growth on the city edges. Surrounding all of it is rural-acreage and agricultural land, plus two large source habitats: the roughly 7,000 acres of mostly undeveloped pine forest on the Robins Air Force Base buffer in the center of the county, and the <strong>Ocmulgee River</strong> bottomland corridor along the eastern boundary. Both continuously disperse raccoons, opossums, squirrels, snakes, and coyotes into the surrounding neighborhoods, which is why Houston sustains a steady year-round mix of suburban-subdivision and rural-property work.`;

    blockB = `<p>Houston County's wildlife mix is a middle-Georgia Coastal Plain profile, shaped by the suburban density around Robins Air Force Base, the I-75 and US 41 commercial corridors, the rural-acreage and agricultural south, and the Ocmulgee River bottomland along the eastern boundary. The animals Houston homeowners call about most often:</p>
      <ul class="tips-list">
        <li><a href="/georgia/warner-robins/raccoon-removal/"><strong>Raccoons</strong></a> — the top attic-and-chimney intruder across Warner Robins, Perry, and Centerville subdivisions, with steady source pressure off the Robins AFB buffer and the Ocmulgee corridor.</li>
        <li><a href="/georgia/warner-robins/squirrel-removal/"><strong>Eastern gray squirrels and fox squirrels</strong></a> — gray squirrels are constant in the suburban canopy, while the larger fox squirrel is a routine call across Perry, southern Warner Robins, and the rural Kathleen acreage in Houston's longleaf-and-pine-hardwood country.</li>
        <li><a href="/georgia/warner-robins/"><strong>Virginia opossums</strong></a> — under decks, sheds, and crawlspaces countywide.</li>
        <li><a href="/georgia/warner-robins/bat-removal/"><strong>Big brown and evening bats</strong></a> — colonies in Warner Robins and Perry housing; Perry's antebellum chimneys around the courthouse square host the longest-tenured colonies.</li>
        <li><a href="/georgia/warner-robins/rat-removal/"><strong>Norway and roof rats</strong></a> — concentrated along the I-75 and US 41 corridors and the Warner Robins commercial density (the Watson Boulevard restaurant-and-retail belt), with roof rats established in subdivision canopy.</li>
        <li><a href="/georgia/warner-robins/"><strong>Striped skunks</strong></a> — denning under sheds, decks, and foundations along the suburban edge.</li>
        <li><strong>Armadillos</strong> — firmly established in Houston County for decades and a routine call for lawn rooting and foundation-planting damage in every city in the county.</li>
        <li><a href="/georgia/warner-robins/"><strong>Snakes</strong></a> — the <strong>copperhead</strong> is the primary venomous species; the common non-venomous snakes are <strong>rat snakes</strong>, <strong>racers</strong>, and <strong>watersnakes</strong>. <strong>Cottonmouths</strong> occur only near water — the Ocmulgee River and its creek drainages — and most "cottonmouth" reports away from water turn out to be harmless watersnakes, so identification before any removal matters.</li>
        <li><a href="/georgia/warner-robins/"><strong>Moles</strong></a> — lawn and landscape tunneling, heaviest in the irrigated suburban yards.</li>
        <li><strong>Coyotes</strong> — established on the rural edges and dispersing off the Robins AFB buffer acreage; most calls involve missing pets or den activity near subdivision-to-woodland transitions.</li>
      </ul>`;

    blockC = `Service coverage spans all of Houston County including ${top4cities}, plus Kathleen and the surrounding unincorporated and rural acreage across the southern and eastern county. Houston's split between dense post-WWII Warner Robins and Centerville subdivisions, Perry's historic-downtown and edge-subdivision housing, and the rural and agricultural land around them means the assigned contractor handles two distinct kinds of work: suburban-subdivision attic exclusion (raccoon, squirrel, and rat work in established Warner Robins, Centerville, and Bonaire neighborhoods) and rural-property multi-structure work (a residence plus barns, sheds, and outbuildings on Kathleen and southern-Houston acreage). Middle Georgia's mild winters keep wildlife active and breeding year-round, so call volume holds steady across all twelve months — and same-day and emergency response covers the full county footprint.`;

    metaTitle = `Wildlife Removal Houston County GA | Warner Robins & Perry`;
    // og:title / twitter:title — same wording as metaTitle; emitted raw by county.ejs
    // so the ampersand renders literally ("&") in the social title.
    ogTitle = `Wildlife Removal Houston County GA | Warner Robins & Perry`;
    metaDescription = `Wildlife removal in Houston County, GA — Warner Robins, Perry & Centerville. Same-day licensed raccoon, squirrel, bat & snake removal. Local pros, 24/7.`;

    geo = { lat: 32.46, lon: -83.66 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Houston_County,_Georgia',
      'https://en.wikipedia.org/wiki/Warner_Robins,_Georgia',
      'https://en.wikipedia.org/wiki/Perry,_Georgia',
    ];
    lastUpdated = '2026-05-26';

    pricing = [
      { name: 'Raccoon trapping & removal',                minPrice: 300,  maxPrice: 650,  notes: 'Perry historic-downtown chimney work and Ocmulgee-corridor properties often run higher' },
      { name: 'Squirrel removal & exclusion',              minPrice: 250,  maxPrice: 550,  notes: 'Includes one-way doors and sealing of identified entry points; fox-squirrel rural-acreage work runs higher' },
      { name: 'Bat colony exclusion (chimney/attic)',      minPrice: 1200, maxPrice: 3500, notes: 'Perry antebellum chimneys; Georgia DNR recommends avoiding exclusion April 1–July 31 when pups are flightless, though a licensed operator may perform necessary work then' },
      { name: 'Snake identification & removal',            minPrice: 150,  maxPrice: 350,  notes: 'Higher for confirmed venomous species (copperhead; cottonmouth near the Ocmulgee)' },
      { name: 'Rodent (Norway / roof rat) control',        minPrice: 400,  maxPrice: 1200, notes: 'I-75 / US 41 corridor and Watson Boulevard commercial-adjacent properties often need expanded-perimeter plans' },
      { name: 'Attic decontamination & remediation',       minPrice: 1000, maxPrice: 4500, notes: 'Insulation removal, HEPA sanitization, damage repair' },
      { name: 'Full home exclusion (multi-entry)',         minPrice: 1500, maxPrice: 4000, notes: 'Galvanized steel mesh, 1-year guarantee' },
    ];

    neighboringCounties = [
      { name: 'Bibb County',     slug: 'bibb-county',     anchor: 'Bibb County wildlife removal',     blurb: 'directly north, toward Macon along I-75' },
      { name: 'Peach County',    slug: 'peach-county',    anchor: 'Peach County wildlife services',   blurb: 'to the northwest, including Fort Valley' },
      { name: 'Macon County',    slug: 'macon-county',    anchor: 'Macon County wildlife removal',    blurb: 'to the west' },
      { name: 'Dooly County',    slug: 'dooly-county',    anchor: 'Dooly County animal removal',      blurb: 'to the south along I-75' },
      { name: 'Pulaski County',  slug: 'pulaski-county',  anchor: 'Pulaski County wildlife services', blurb: 'to the southeast, including Hawkinsville' },
      { name: 'Twiggs County',   slug: 'twiggs-county',   anchor: 'Twiggs County animal removal',     blurb: 'to the northeast, across the Ocmulgee River' },
    ];

    extendedBody = `
      <aside class="answer-box" style="background:#f1f5f9;border-left:4px solid #2e7d32;padding:18px 22px;margin:0 0 28px;border-radius:0 8px 8px 0;">
        <h3 style="margin:0 0 10px;font-size:1.1rem;color:#1b5e20;">Quick Answer — Wildlife Removal in Houston County, GA</h3>
        <p style="margin:0;font-size:0.95rem;line-height:1.55;">Houston County wildlife removal is handled by one licensed contractor serving <a href="/georgia/warner-robins/">Warner Robins</a>, <a href="/georgia/perry/">Perry</a>, <a href="/georgia/centerville/">Centerville</a>, <a href="/georgia/bonaire/">Bonaire</a>, <a href="/georgia/kathleen/">Kathleen</a>, and the surrounding rural acreage. Core services include <a href="/georgia/warner-robins/raccoon-removal/">raccoon removal</a>, <a href="/georgia/warner-robins/squirrel-removal/">squirrel removal</a>, <a href="/georgia/warner-robins/bat-removal/">bat exclusion</a>, <a href="/georgia/warner-robins/">snake removal</a>, <a href="/georgia/warner-robins/rat-removal/">rodent control along the I-75 / US 41 corridor</a>, attic remediation, and humane trapping. All work is licensed under the Georgia DNR Wildlife Resources Division and typically scheduled same-day. Warner Robins generates the highest call volume because of its dense post-WWII suburban housing built around Robins Air Force Base.</p>
      </aside>

      <h2>Signs You Have Wildlife in Your Houston County Home</h2>
      <p>What you hear — and when — is the fastest way to narrow down what's in the structure before an inspection confirms it:</p>
      <ul class="tips-list">
        <li><strong>Heavy, slow thumping or dragging in the attic at dusk and dawn</strong> usually means a <a href="/georgia/warner-robins/raccoon-removal/">raccoon</a> — often a female that has moved in to den.</li>
        <li><strong>Fast, light scampering overhead during daylight</strong> points to a <a href="/georgia/warner-robins/squirrel-removal/">squirrel</a> (Eastern gray, or a fox squirrel on the rural-acreage and pine-edge properties).</li>
        <li><strong>Steady scurrying or gnawing inside walls after dark</strong> is most often <a href="/georgia/warner-robins/rat-removal/">rats</a> — Norway rats low in the structure, roof rats up in the attic and soffit line.</li>
        <li><strong>Faint chittering at the roofline at summer dusk, a tarry smear, or gritty droppings under a gap</strong> indicates <a href="/georgia/warner-robins/bat-removal/">bats</a>; the guano accumulation is often noticed before the bats themselves.</li>
        <li><strong>Torn soffits, lifted shingles, or pried vents</strong> are usually raccoon work; a clean quarter-sized chew hole is a squirrel entry.</li>
        <li><strong>A persistent foul odor with no animal in sight</strong> can be a <a href="/georgia/warner-robins/">dead animal</a> in a wall or attic void.</li>
      </ul>

      <h2>Wildlife in Your House Right Now? What to Do</h2>
      <p>If a raccoon, snake, bat, or squirrel is loose in your living space, call for same-day Houston County dispatch first, then keep everyone safe while you wait:</p>
      <ul class="tips-list">
        <li><strong>Don't corner, grab, or chase the animal.</strong> A bite or scratch from a raccoon, bat, skunk, or fox is treated as a rabies exposure by Georgia DPH.</li>
        <li><strong>Confine it to one room.</strong> Close interior doors and block the gap underneath with a rolled towel so it can't move deeper into the house.</li>
        <li><strong>Open one exterior door or low window in that room if it's safe.</strong> Most animals — a bat, a single snake or squirrel — will leave on their own toward the opening once the room is quiet and dim.</li>
        <li><strong>Keep children and pets well clear</strong> of the contained area.</li>
        <li><strong>If it's a bat and anyone was asleep in the room,</strong> do not release it — Georgia DPH treats that as a possible exposure unless the bat can be captured for testing.</li>
        <li><strong>Don't light a fire</strong> if you suspect a bird or bat is in the chimney; that turns a removal into a dead-animal job.</li>
      </ul>

      <h2>Houston County Geography Shapes the Wildlife Call Mix</h2>
      <p>Houston County sits squarely on the middle-Georgia <strong>Coastal Plain</strong> south of the Fall Line, with sandy soils, longleaf-and-loblolly pine remnants, and mixed pine-hardwood across the rural southern half. Two large source habitats drive most of the residential pressure. The <strong>Robins Air Force Base</strong> buffer — roughly 7,000 acres of mostly undeveloped pine forest in the center of the county — functions as one of the largest contiguous wildlife source zones in middle Georgia, steadily dispersing raccoons, opossums, fox squirrels, and coyotes into the surrounding Warner Robins and Centerville neighborhoods. Along the eastern boundary, the <strong>Ocmulgee River</strong> bottomland corridor sustains a year-round source population for raccoons, opossums, rat snakes, and the occasional cottonmouth in its slack-water reaches.</p>
      <p>The housing stock splits the work into two profiles. <strong>Warner Robins and Centerville</strong> are almost entirely post-1942 subdivisions built up around the base — the source of most of the county's suburban attic exclusion (raccoon, squirrel, and roof-rat work). <strong>Perry's</strong> antebellum and Victorian core around the courthouse square hosts the county's longest-tenured big-brown-bat chimney colonies, while its edge subdivisions add standard suburban work. The rural-acreage south around <strong>Kathleen</strong> brings multi-structure jobs — residence plus barns, sheds, and outbuildings — and the fox-squirrel and coyote pressure that comes with pine-and-farm country.</p>

      <h2>Typical Wildlife Removal Pricing in Houston County</h2>
      <p>Pricing varies with species, property complexity, and the scope of exclusion work — these ranges reflect what most homeowners across the Warner Robins and Perry submarkets pay for completed work. Free phone estimates are standard once species and structure are identified.</p>
      <table class="pricing-table" style="width:100%;border-collapse:collapse;margin:18px 0;font-size:0.95rem;">
        <thead>
          <tr style="background:#f1f5f9;text-align:left;">
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Service</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Typical Range</th>
            <th style="padding:10px 12px;border:1px solid #e5e7eb;">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Raccoon trapping &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$300–$650</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Perry historic-downtown chimney work and Ocmulgee-corridor properties often run higher</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Squirrel removal &amp; exclusion</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$250–$550</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Includes one-way doors and sealing of identified entry points; fox-squirrel rural-acreage work runs higher</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Bat colony exclusion (chimney/attic)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,200–$3,500+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Perry antebellum chimneys; Georgia DNR recommends avoiding exclusion April 1–July 31 when pups are flightless, though a licensed operator may perform necessary work then</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Snake identification &amp; removal</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$150–$350 per visit</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Higher for confirmed venomous species (copperhead; cottonmouth near the Ocmulgee)</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Rodent (Norway/roof rat) control</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$400–$1,200</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">I-75 / US 41 corridor and Watson Boulevard commercial-adjacent properties often need expanded-perimeter plans</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Attic decontamination &amp; remediation</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,000–$4,500</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Insulation removal, HEPA sanitization, damage repair</td></tr>
          <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;">Full home exclusion (multi-entry)</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">$1,500–$4,000+</td><td style="padding:10px 12px;border:1px solid #e5e7eb;">Galvanized steel mesh, 1-year guarantee</td></tr>
        </tbody>
      </table>

      <h2>Local Authorities and Regulations</h2>
      <p>Houston County wildlife removal operates under the <strong><a href="https://georgiawildlife.com/" target="_blank" rel="noopener">Georgia DNR Wildlife Resources Division</a></strong>, which issues the Trapping License and Nuisance Wildlife Control Permit required for commercial operators. County animal-control services handle domestic animals — stray dogs and cats, leash and bite complaints — and do not respond to nuisance wildlife in attics, chimneys, walls, or yards, which is referred to private licensed operators. Federal protections apply to bats, all migratory birds (hawks, owls, woodpeckers, chimney swifts), and the federally proposed-for-listing tricolored bat documented in middle Georgia. Georgia DNR recommends avoiding bat exclusion <strong>April 1 through July 31</strong>, when flightless pups are present — a recommendation rather than a flat statutory ban, and a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window. Large or protected species — white-tailed deer, feral hogs, state-listed gopher tortoises in the southern sandhill remnants, and any American alligator over four feet in the lower Ocmulgee — fall under direct Georgia DNR management and should be referred to the agency rather than handled privately.</p>
    `;

    faqs = [
      {
        q: `How much does wildlife removal cost in Warner Robins and Houston County?`,
        a: `Pricing varies with species, property complexity, and the scope of exclusion work. A standard raccoon trapping-and-removal job runs $300–$650; Perry historic-downtown chimney access and Ocmulgee-corridor properties often run higher. Squirrel removal with exclusion runs $250–$550, with fox-squirrel rural-acreage work toward the upper end. Bat colony exclusion runs $1,200–$3,500+. Norway and roof rat control runs $400–$1,200; I-75 / US 41 corridor and Watson Boulevard commercial-adjacent properties often need expanded-perimeter plans rather than single-property treatment. Full home exclusion with galvanized steel mesh and a 1-year guarantee runs $1,500–$4,000+, and attic decontamination after a long-established colony can add $1,000–$4,500. Phone consultations and on-site estimates are free.`
      },
      {
        q: `What wildlife is most common in Houston County, Georgia?`,
        a: `Raccoons, Eastern gray and fox squirrels, Virginia opossums, big brown and evening bats, and Norway and roof rats make up the bulk of attic and yard intrusions across Warner Robins, Perry, Centerville, and Bonaire. Striped skunks den under sheds and decks on the suburban edge, and armadillos — firmly established in Houston for decades — are a routine call for lawn and foundation-planting damage. Snake calls are dominated by non-venomous rat snakes, racers, and watersnakes, with the copperhead the primary venomous species; cottonmouths occur only near the Ocmulgee River and its creek drainages. Coyotes are established on the rural edges, dispersing off the Robins Air Force Base buffer acreage. Larger species — white-tailed deer and feral hogs — fall under Georgia DNR management rather than the private removal industry.`
      },
      {
        q: `When is the best time to handle bat exclusion in Houston County?`,
        a: `Georgia DNR recommends avoiding bat exclusion from April 1 through July 31, when flightless pups are present in the roost and would be sealed inside. This is a DNR recommendation rather than a flat statutory ban — a licensed Nuisance Wildlife Control Operator may perform necessary exclusion during that window when a situation requires it, timed carefully to avoid trapping pups. Outside that window, late summer through early spring is the preferred time for permanent bat work. Bat exclusion in Georgia uses one-way exit devices rather than trapping, which is illegal for bats; a licensed contractor inspects the structure, schedules the work in an appropriate window, and seals entry points only after the colony has exited. Perry's antebellum courthouse-square chimneys host the county's longest-tenured colonies and the most scope-intensive jobs.`
      },
      {
        q: `Is wildlife removal regulated in Houston County?`,
        a: `Yes. All commercial wildlife removal in Houston County operates under Georgia DNR Wildlife Resources Division licensing. Georgia DNR requires every commercial wildlife trapper to hold a Trapping License, and for properties using lethal control, a Nuisance Wildlife Control Permit. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers, chimney swifts), and the federally proposed-for-listing tricolored bat documented in middle Georgia. State-listed gopher tortoises persist in the southern Houston sandhill remnants and are protected under Georgia law. Every contractor in this directory operating in Houston County holds the applicable state and federal credentials.`
      },
      {
        q: `Do raccoons come back after removal?`,
        a: `Yes — unless the exclusion work is complete. Trap-and-relocate without sealing entry points has a near-100% recurrence rate within weeks, because the property is still broadcasting access cues (open soffit corners, missing chimney caps, gaps in foundation vents) to neighboring raccoons. Effective Houston County raccoon work pairs trapping with structural exclusion: one-way doors on confirmed entry points, galvanized steel mesh on chimney chases, and sealed soffit returns. With full multi-entry exclusion, recurrence drops to under 10% within the first year. Properties backing onto the Robins Air Force Base buffer or the Ocmulgee corridor see steady source pressure from a permanent population, so annual inspection is worthwhile even after a complete seal.`
      }
    ];

  }

  // Generic fallback for Georgia counties without a dedicated content branch
  // above. Builds differentiated blockA/B/C and meta from per-county data so
  // these pages carry a unique title, a real meta description, and substantive
  // local content rather than the near-identical boilerplate that thin/duplicate
  // detection penalizes. Counties that warrant deeper local detail should still
  // get their own branch above (which sets these before this point).
  if (!blockA) {
    const seat = county.county_seat || county.largest_cities[0];
    const cities3 = county.largest_cities.slice(0, 3).join(', ');
    const allCities = county.largest_cities.join(', ');
    blockA = `${countyName} sits in ${county.region}. With a population of ${county.population.toLocaleString()} and its county seat at ${seat}, ${countyName} was established in ${county.established}. ${cap(county.habitat_type)}.`;
    blockB = `${cap(county.regional_wildlife)}. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of ${countyName}, including ${allCities}, along with the surrounding unincorporated communities and rural acreage. Wildlife removal in ${seat} and across ${countyName} is handled by licensed contractors who pair humane trapping with full structural exclusion and attic remediation, all under Georgia DNR Wildlife Resources Division licensing.`;
    if (!metaTitle) metaTitle = `${countyName} Wildlife Removal — ${seat}, GA | Same-Day`;
    if (!metaDescription) metaDescription = `Licensed wildlife removal in ${countyName}, GA — ${cities3} & nearby. Same-day raccoon, squirrel, bat & snake removal. Local pros, 24/7.`;
  }

  if (!blockD) blockD = `Wildlife intrusion in ${countyName} follows Georgia's main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
  if (!blockE) blockE = `All commercial wildlife removal in Georgia is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds the applicable Georgia DNR licensing and operates within Wildlife Resources Division guidelines on species-specific handling and relocation.`;

  return { blockA, blockB, blockBHeading, blockC, blockD, blockE, metaTitle, metaDescription, metaHook, ogTitle, heroIntro, heroImage, extendedBody, faqs, neighboringCounties, geo, sameAs, lastUpdated, contractor, pricing, trustBadges };
}

// ---- Tennessee county content ----
function tennesseeContent(countyName, county, s) {
  const top4cities = county.largest_cities.slice(0, 4).join(', ');

  // testimonials shape — paste real customer reviews when collected. Schema:
  //   testimonials = [
  //     { author: 'Sarah M.', location: 'Brentwood, TN', rating: 5,
  //       date: '2025-09-15', text: 'They came out same-day and ...' },
  //     ...
  //   ]
  // Adding entries automatically lights up both the visual testimonial section
  // and the AggregateRating + Review JSON-LD on the county hub and every
  // indexable county-animal hub. Do NOT populate with fabricated reviews —
  // Google's review policies require schema reviews to match real on-page content.
  let blockA, blockB, blockC, metaTitle, metaDescription, heroIntro;
  let extendedBody = null;
  let faqs = null;
  let neighboringCounties = null;
  let geo = null;
  let sameAs = null;
  let testimonials = null;
  let lastUpdated = null;
  let contractor = null;

  if (countyName === 'Davidson County') {
    blockA = `Davidson County sits in the heart of Middle Tennessee's Nashville Basin along the Cumberland River, where Tennessee's state capital and largest urban core consolidated with the surrounding county in 1963 to form the <strong>Metropolitan Government of Nashville and Davidson County</strong> — the densest, most economically active, and most architecturally varied wildlife removal market in the state. With a population of ${county.population.toLocaleString()} across the consolidated Nashville-Davidson footprint, the county runs from the pre-1900s brick row houses and early-1900s shotgun stock of East Nashville and Germantown, through downtown's Lower Broadway and Music Row, the affluent mature-canopy neighborhoods of Belle Meade, Forest Hills, Oak Hill, and Green Hills, the mid-century suburbs of Donelson, Madison, Inglewood, Crieve Hall, and Antioch, and out into the rugged Western Highland Rim terrain of Bellevue, Bells Bend, and Joelton. Established in ${county.established} and named for Revolutionary War general William Lee Davidson, the county is also home to six satellite cities — Belle Meade, Berry Hill, Forest Hills, Goodlettsville, Oak Hill, and the partially-Davidson Goodlettsville — that maintain separate municipal services inside Metro's borders, plus a regionally significant urban greenway-and-park network anchored by Warner Parks, Radnor Lake, Beaman Park, Bells Bend, and the Cumberland River floodplain corridor that defines Nashville's distinctive urban-wildlife profile.`;
    blockB = `${cap(county.regional_wildlife)}. Virginia opossums shelter under decks, porches, and crawl spaces across the older East Nashville, Germantown, Inglewood, and Donelson housing stock, and dead-animal calls run year-round given Davidson's near-continuous urban wildlife activity. Striped skunks are persistent under porches and storage buildings throughout the pre-1950s residential housing stock countywide, and red and gray foxes routinely den under decks and outbuildings on the larger Belle Meade, Forest Hills, and Bellevue properties as well as the Bells Bend rural west side. Snake calls beyond copperheads — primarily Eastern rat snakes (frequently mistaken for venomous), garter snakes, and northern and brown watersnakes along the Cumberland and Mill Creek corridors — concentrate in spring and fall around the wooded properties throughout the western and southern halves of the county. River otters use the Cumberland River corridor and the J. Percy Priest tributaries, and the Mill Creek system supports the federally endangered <strong>Nashville crayfish</strong> — endemic to this watershed and to no other system in the world. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Davidson County including ${top4cities}, plus the Donelson, Hermitage, Antioch, Bellevue, Madison, Inglewood, Hillsboro Village, Belmont, 12 South, Sylvan Park, Green Hills, Crieve Hall, Edgehill, the Gulch, Music Row, East Nashville, Germantown, Joelton, and Bells Bend communities. The county's mix of dense urban entertainment and food-service corridors, pre-1900s historic brick housing stock, mid-century ring suburbs, affluent old-growth canopy estates in Belle Meade and Forest Hills, and rugged western Highland Rim terrain — combined with the year-round wildlife activity that defines middle Tennessee's mild-winter climate — means contractors here handle the heaviest mix of urban Norway rat work, large bat colony exclusion in pre-1920s brick, aggressive coyote management in the Warner Parks and Cumberland River greenway corridors, copperhead removal in the Radnor Lake and Belle Meade hillside neighborhoods, and Mill Creek-system work that requires federal Nashville crayfish consultation.`;
    metaTitle = `Davidson County Wildlife Removal — Nashville, Belle Meade, Donelson, Antioch TN`;
    metaDescription = `Licensed wildlife removal in Davidson County, TN — Nashville, Belle Meade, Donelson, Hermitage, Antioch, Bellevue & Green Hills. Bats, rats, coyotes, copperheads, raccoons. Same-day service.`;
    heroIntro = `Serving homeowners across <strong>Nashville</strong>, <strong>Belle Meade</strong>, <strong>Donelson</strong>, <strong>Hermitage</strong>, <strong>Antioch</strong>, <strong>Bellevue</strong>, and the <strong>Green Hills</strong> corridor — same-day wildlife removal, exclusion, and attic remediation by licensed Tennessee contractors.`;

    geo = { lat: 36.17, lon: -86.78 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Davidson_County,_Tennessee',
      'https://en.wikipedia.org/wiki/Nashville,_Tennessee',
    ];

    neighboringCounties = [
      { name: 'Williamson County', slug: 'williamson-county', anchor: 'Wildlife removal in Williamson County',  blurb: 'directly to the south — Franklin, Brentwood, and the Cool Springs corridor' },
      { name: 'Rutherford County', slug: 'rutherford-county', anchor: 'Rutherford County wildlife services',    blurb: 'to the southeast, anchored by Murfreesboro and Smyrna' },
      { name: 'Wilson County',     slug: 'wilson-county',     anchor: 'Wilson County animal removal',          blurb: 'to the east, sharing the J. Percy Priest Lake shoreline and Mt. Juliet' },
      { name: 'Sumner County',     slug: 'sumner-county',     anchor: 'Sumner County wildlife removal',         blurb: 'to the northeast, sharing Old Hickory Lake and including Hendersonville' },
      { name: 'Robertson County',  slug: 'robertson-county',  anchor: 'Robertson County wildlife services',     blurb: 'to the north, the rural farmland corridor north of Goodlettsville' },
      { name: 'Cheatham County',   slug: 'cheatham-county',   anchor: 'Cheatham County wildlife removal',       blurb: 'to the west, the lower Cumberland River and the Bells Bend boundary' },
    ];

    extendedBody = `
      <h2>Davidson County's Geography Shapes Its Wildlife Activity</h2>
      <p>Davidson County sits squarely in the <strong>Nashville Basin</strong> — the limestone-floored interior lowland of Middle Tennessee — with the <strong>Western Highland Rim</strong> rising along the western edge of the county at Bellevue, Bells Bend, and Joelton, and the <strong>Cumberland River</strong> cutting from northeast to southwest directly through downtown Nashville. The Cumberland is the dominant ecological feature of the county and the principal wildlife corridor connecting Davidson to the surrounding counties. Cedar-glade limestone outcrops are scattered across the southern half of the county — most notably at <strong>Couchville Cedar Glade State Natural Area</strong> on the Percy Priest peninsula — and produce the rocky, brushy habitat that copperheads and the occasional timber rattlesnake use. The mature oak-hickory canopy of Belle Meade, Forest Hills, Oak Hill, Hillsboro, and Green Hills covers some of the oldest residential streetscapes in the region and drives Davidson's heavy raccoon, squirrel, and bat call volume.</p>
      <p>Within or directly bordering the county sit several major public conservation lands and corridors: <strong>Radnor Lake State Park and State Natural Area</strong> in south Nashville (a Class II Natural Area — Tennessee's strictest park-protection category), <strong>Edwin and Percy Warner Parks</strong> on the western edge of Belle Meade (Nashville's largest municipal forest reserve at over 3,200 acres combined), <strong>Beaman Park</strong> in the rugged northwest, <strong>Bells Bend Park and Outdoor Center</strong> on the rural Cumberland meander, <strong>Shelby Bottoms Greenway and Nature Park</strong> along the Cumberland floodplain in East Nashville, and the southeast portion of the county that fronts <strong>J. Percy Priest Lake</strong> and includes part of <strong>Long Hunter State Park</strong>. The <strong>Hermitage</strong> historic site (Andrew Jackson's plantation) adds another layer of wooded, low-density habitat in eastern Davidson that pushes wildlife squarely into the surrounding residential blocks of Hermitage and Donelson.</p>

      <h3>Waterways That Move Wildlife Through the County</h3>
      <p>The Cumberland corridor is the dominant wildlife travel route, but Davidson is also drained by <strong>Mill Creek</strong>, <strong>Browns Creek</strong>, <strong>Whites Creek</strong>, <strong>Richland Creek</strong>, <strong>Stones River</strong> (forming the southern arm of Percy Priest), and a network of smaller tributaries — every one of which functions as a wildlife travel corridor connecting the county's parks and natural areas to the dense residential interior. <strong>Beavers</strong> move through these tributaries and routinely flood storm-detention ponds, walking-path culverts, and low-lying yards in the subdivisions along Mill Creek and Browns Creek and on the Percy Priest shoreline. River otters use the Cumberland corridor and the lower Stones River. The <strong>Mill Creek</strong> watershed is the only documented habitat in the world for the federally endangered <strong>Nashville crayfish</strong> (<em>Faxonius shoupi</em>) — meaning any in-stream or bank work in the Mill Creek system in eastern Davidson and the southern Antioch area is subject to direct U.S. Fish & Wildlife Service consultation. The Cumberland River system also supports federally listed freshwater mussels, and the broader watershed's mussel and darter fauna affects any large in-stream project.</p>

      <h2>Wildlife Species Present in Davidson County</h2>
      <p>Davidson residents most frequently call about animals that have moved from these urban parks and river corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Norway rats</strong> — the dominant urban nuisance species, with the densest pressure in middle Tennessee across downtown Lower Broadway, the Gulch, Germantown, the older East Nashville commercial blocks (Five Points, East End, Riverside), Music Row, and the food-service corridors of Hillsboro Village, 12 South, and the Nations</li>
        <li><strong>Raccoons</strong> — heavy attic and chimney call volume across Belle Meade, Forest Hills, Green Hills, East Nashville, Inglewood, Donelson, and the older inner-ring neighborhoods</li>
        <li><strong>Eastern gray squirrels</strong> — constant pressure across the mature oak-hickory canopy of Belle Meade, Forest Hills, Hillsboro Village, Belmont, 12 South, Sylvan Park, and the original Donelson and Madison residential streetscapes</li>
        <li><strong>Big brown bats, Mexican (Brazilian) free-tailed bats, and evening bats</strong> — heavy maternity colonies in the pre-1920s brick housing stock of East Nashville (Edgefield, Lockeland Springs, Inglewood), Germantown, Belmont-Hillsboro, Music Row, and the original Belle Meade and Green Hills estates, plus larger Mexican free-tailed colonies in commercial structures throughout downtown and the Music City Center area</li>
        <li><strong>Eastern coyotes</strong> — now firmly established across every Nashville neighborhood, using the Warner Parks, Radnor Lake, Shelby Bottoms, Beaman Park, and Cumberland River greenway corridors as travel routes and den sites</li>
        <li><strong>Copperheads</strong> — the dominant venomous snake call, concentrated in the wooded properties of Belle Meade, Forest Hills, Oak Hill, the Radnor Lake and Warner Parks bluff edges, the Bells Bend and Bellevue hillsides, and the Beaman Park-adjacent Joelton properties</li>
        <li><strong>Beavers and river otters</strong> in the Cumberland, Mill Creek, Browns Creek, Whites Creek, Richland Creek, and the Stones River/Percy Priest tributaries</li>
        <li><strong>Nashville crayfish (federally endangered)</strong> — endemic to the Mill Creek system in eastern Davidson; in-stream or bank work along Mill Creek requires direct U.S. Fish & Wildlife Service consultation</li>
        <li><strong>Woodchucks (groundhogs)</strong> — burrow damage to lawns, foundation plantings, and outbuildings across the larger Belle Meade, Forest Hills, Oak Hill, and Bells Bend lots</li>
        <li><strong>Striped skunks, red foxes, and gray foxes</strong> — denning under porches, sheds, and storage buildings throughout the pre-1950s housing stock and the wooded west-Davidson properties</li>
        <li><strong>Roof rats</strong> — documented in older Nashville commercial corridors and sometimes appearing alongside Norway rats in the downtown and East Nashville food-service blocks</li>
        <li><strong>White-tailed deer</strong> — heavy density across the wooded west-Davidson neighborhoods (Belle Meade, Forest Hills, Bellevue, Bells Bend) and the Percy Priest greenbelt; vehicle-collision rates are significant, but deer fall under TWRA management rather than the private removal industry</li>
        <li>Snakes encountered residentially are dominated by the <strong>Eastern rat snake</strong> (frequently mistaken for venomous), the <strong>northern copperhead</strong>, <strong>northern and brown watersnakes</strong> along the Cumberland and Mill Creek, and common <strong>garter snakes</strong>. <strong>Timber rattlesnakes</strong> occur but are essentially restricted to the most rugged ridgeline habitat on the western and southern edges of the county — encounters at residential properties are uncommon.</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Davidson County Job Mix</h2>
      <p>Several patterns in Davidson's call volume are distinctive enough to call out:</p>

      <h3>Norway rat control across downtown, East Nashville, and the food-service corridors</h3>
      <p>Davidson County carries the heaviest urban rat pressure in middle Tennessee — concentrated along Lower Broadway, the Gulch, Germantown, the East Nashville food-service blocks (Five Points, East End, Riverside), Music Row, and the Hillsboro Village, 12 South, and Nations corridors. Most calls are driven by burrow systems in the alley-and-dumpster gaps behind restaurants and bars, by the dense pre-1900s sewer infrastructure that runs beneath downtown and the older commercial neighborhoods, and by the river-corridor and storm-detention pond networks that thread between developments. Effective control is rarely a single visit — it requires bait-station systems coordinated across adjacent properties, structural sealing of foundation gaps and utility penetrations, and exterior pressure reduction from neighboring food-source properties. Roof rat populations are increasingly documented in some of the same blocks and require a different baiting and exclusion approach because they nest in elevated voids rather than in burrows.</p>

      <h3>Bats in pre-1920s East Nashville, Germantown, and Belle Meade brick housing stock</h3>
      <p>The pre-1920s housing stock in East Nashville (Edgefield, Lockeland Springs, Inglewood), Germantown, the Belmont-Hillsboro and Music Row historic districts, and the original Belle Meade and Forest Hills estates is the classic substrate for big brown bat and Mexican free-tailed bat maternity colonies — louvered gable vents, original wood-shake or slate roofing, decades of unmaintained soffits, and the brick-and-stone parapet walls common to the older commercial structures. Mexican free-tailed bats form the larger colonies (sometimes 500-2,000 individuals) in larger commercial structures throughout downtown, the Music City Center area, and the older Donelson and Madison commercial corridors, and the guano accumulation in long-occupied roosts can be substantial enough to require HEPA-equipped decontamination after exclusion. TWRA restricts active exclusion during the bat maternity period (roughly mid-May through early August) to protect non-volant pups, so most exclusion work is scheduled outside that window. Davidson's older brick housing stock is also more entry-point-dense than the Williamson and Rutherford suburban housing stock to the south and east — multi-entry exclusion (five to ten or more sealed points per property) is the norm rather than the exception.</p>

      <h3>Coyote management in the Warner Parks, Radnor, and Cumberland greenway corridors</h3>
      <p>Coyote sightings now occur in nearly every Nashville neighborhood, with the heaviest call density in Belle Meade and Forest Hills (driven by the Warner Parks corridor and the Radnor Lake bluff edge), East Nashville and Inglewood (Shelby Bottoms and the Cumberland floodplain), the Bellevue and Bells Bend rural-edge subdivisions, and the Antioch and Hermitage subdivisions backing onto Percy Priest. Most calls are driven by missing cats, daytime sightings near schools and parks, or visible den activity in the stormwater easements and creek corridors that thread between developments. Coyotes are using the Warner Parks corridor, the Radnor Lake bluffs, the Cumberland River greenway, the Mill Creek and Browns Creek corridors, the Beaman Park-Bells Bend rural edge, and the Shelby Bottoms floodplain as travel routes and den sites. Removal is rarely lethal — most resolutions involve hazing, exclusion of food sources (pet food left out, accessible trash, fallen fruit), and disturbance of confirmed den sites. Metro Nashville has its own animal services policies that affect when and where lethal removal is allowed inside the consolidated city limits.</p>

      <h3>Copperhead removal in the Radnor, Belle Meade, and Bells Bend hillsides</h3>
      <p>Copperhead encounters are routine in the wooded properties of Belle Meade, Forest Hills, Oak Hill, the Radnor Lake and Warner Parks bluff edges, the Bells Bend and Bellevue hillsides, and the Beaman Park-adjacent Joelton properties — terrain that produces the rocky, brushy habitat copperheads use. Encounters peak in spring and early fall when daytime temperatures drive snakes to bask on warm surfaces (rock retaining walls, brick patios, mulch beds, paved walkways). A licensed contractor will identify the species before handling — the Eastern rat snake is the most frequently mis-identified non-venomous species in this county and accounts for many calls that turn out to be harmless — and coordinate with local emergency services for any envenomation concern.</p>

      <h3>Beaver flooding along Mill Creek, Browns Creek, and the Percy Priest shoreline</h3>
      <p>Subdivisions along Mill Creek (Antioch, Crieve Hall, southeast Davidson), Browns Creek (south Nashville), Whites Creek (north Davidson), Richland Creek (West Nashville and Sylvan Park), and the Percy Priest shoreline see recurring beaver-related flooding of yards, walking paths, greenway culverts, and storm-detention ponds. Most resolutions involve some combination of trapping and the installation of dam-leveler devices to manage water levels rather than full beaver removal. Work in or directly adjacent to the Mill Creek system requires coordination with TWRA and the U.S. Fish & Wildlife Service given the federally endangered Nashville crayfish populations in the watershed, and any work along the Cumberland main stem may require U.S. Army Corps of Engineers coordination given the lock-and-dam navigation infrastructure.</p>

      <h2>Federally Protected Species in the Davidson County Watersheds</h2>
      <p>The Cumberland River and Mill Creek systems in Davidson County support several federally protected aquatic species that affect any in-stream or bank work in the county. The <strong>Nashville crayfish</strong> (<em>Faxonius shoupi</em>) is federally endangered and is endemic to the Mill Creek watershed in eastern Davidson — Mill Creek is the only documented habitat for this species in the world. Any in-stream work, bank stabilization, culvert replacement, or beaver-management activity in the Mill Creek system requires direct U.S. Fish & Wildlife Service Tennessee Field Office consultation. Several federally listed <strong>freshwater mussels</strong> occur in the Cumberland River and the broader watershed. The <strong>gray bat</strong> (federally endangered) and <strong>Indiana bat</strong> (federally endangered) have documented summer feeding flights over the Cumberland corridor and may roost in caves on the western and southern edges of the county — bat handling near these populations requires TWRA and U.S. Fish & Wildlife Service coordination. The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing and is documented in middle Tennessee. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act and are nesting at Old Hickory Lake and Percy Priest Lake within driving range of east Davidson. None of this affects most residential work — but contractors operating in the county are required to know which species can be handled directly and which require state or federal coordination.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Metro Nashville Animal Care and Control</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, groundhogs, skunks, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong>Tennessee Wildlife Resources Agency (TWRA) Region II — Nashville office</strong> (headquartered in Davidson County), which administers the Nuisance Wildlife Control Operator (NWCO) certification required of commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats during maternity periods, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons), the federally endangered Nashville crayfish in the Mill Creek system, the federally listed bats and mussels in the Cumberland system, and bald eagles at Old Hickory and Percy Priest. The <strong>Metropolitan Government of Nashville and Davidson County</strong> maintains its own municipal codes that affect wildlife work — particularly around discharge of firearms, trapping inside the consolidated city limits, and the use of pesticides and rodenticides in the food-service corridors — and the satellite cities of Belle Meade, Berry Hill, Forest Hills, Oak Hill, and Goodlettsville maintain additional municipal codes that apply on top of Metro's. Historic-overlay districts in East Nashville, Germantown, the Edgefield neighborhood, and the Music Row commercial district require coordination with the Metro Historic Zoning Commission for any visible structural changes during exclusion work. Every contractor in this directory operating in Davidson County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Davidson County, Tennessee?',
        a: 'In residential and commercial calls across Davidson County, Norway rats are the dominant urban nuisance species — particularly in downtown, the Gulch, Germantown, East Nashville, Music Row, and the Hillsboro Village, 12 South, and Nations food-service corridors. Raccoons, Eastern gray squirrels, Virginia opossums, big brown bats, and Mexican free-tailed bats make up the bulk of attic and chimney intrusions across the older inner-ring neighborhoods. Snake calls — primarily Eastern rat snakes and northern copperheads — concentrate around the wooded properties of Belle Meade, Forest Hills, Oak Hill, the Radnor Lake and Warner Parks bluff edges, and the Bells Bend rural west side. Coyotes are now firmly established across every Nashville neighborhood. Beavers drive most of the water-related complaints along Mill Creek, Browns Creek, Whites Creek, Richland Creek, and the Percy Priest shoreline. The Mill Creek watershed contains the world\'s only documented habitat for the federally endangered Nashville crayfish. Larger species — white-tailed deer in west Davidson, the very rare black bear that wanders from the Cheatham line, and migratory waterfowl — fall under direct TWRA management rather than the private removal industry.'
      },
      {
        q: 'How serious is the rat problem in Nashville and East Nashville?',
        a: 'Davidson County carries the heaviest urban rat pressure in middle Tennessee. Norway rats are concentrated along Lower Broadway, the Gulch, Germantown, the East Nashville food-service blocks (Five Points, East End, Riverside), Music Row, and the Hillsboro Village, 12 South, and Nations corridors — driven by burrow systems in the alley-and-dumpster gaps behind restaurants and bars, the dense pre-1900s sewer infrastructure beneath downtown and the older commercial neighborhoods, and the river-corridor and storm-detention pond networks. Effective control is rarely a single visit — it requires bait-station systems coordinated across adjacent properties, structural sealing of foundation gaps and utility penetrations, and exterior pressure reduction from neighboring food-source properties. Roof rats are increasingly documented in some of the same blocks and require a different baiting and exclusion approach because they nest in elevated voids rather than in burrows. A licensed contractor will scope the property, the neighboring blocks, and the city infrastructure draws before quoting a sustainable-control plan.'
      },
      {
        q: 'What should I do about bats in my East Nashville or Germantown attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Tennessee carry rabies risk, are protected by state and federal regulations during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. Davidson\'s pre-1920s housing stock — East Nashville (Edgefield, Lockeland Springs, Inglewood), Germantown, the Belmont-Hillsboro and Music Row historic districts, and the original Belle Meade and Forest Hills estates — is the classic substrate for big brown bat and Mexican free-tailed bat maternity colonies forming in louvered gable vents and original wood-shake or slate roofing. Mexican free-tailed bat colonies in larger commercial structures (downtown, Music City Center, older Donelson and Madison commercial blocks) can produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion. TWRA restricts active exclusion during the maternity period (roughly mid-May through early August) to protect non-volant pups. A licensed contractor will typically schedule work for August through April, install one-way exit devices, and seal the structure once the colony has been confirmed to have left. Davidson\'s older brick housing also tends to require multi-point exclusion (five to ten or more sealed entries per property) rather than a single-point repair.'
      },
      {
        q: 'Are coyotes a problem in Belle Meade, East Nashville, and the Nashville greenways?',
        a: 'Yes — coyote sightings are now routine across nearly every Nashville neighborhood, with the heaviest activity in Belle Meade and Forest Hills (driven by the Warner Parks corridor and the Radnor Lake bluff edge), East Nashville and Inglewood (Shelby Bottoms and the Cumberland floodplain), the Bellevue and Bells Bend rural-edge subdivisions, and the Antioch and Hermitage subdivisions backing onto Percy Priest. The most common reasons residents call are missing cats, daytime sightings near schools and parks, and visible den activity in stormwater easements and creek corridors. Resolutions are rarely lethal — they typically involve hazing, removing food sources (pet food left out, accessible trash, fallen fruit), and disrupting confirmed den sites. Metro Nashville has its own animal services policies that affect when and where lethal removal is allowed inside the consolidated city limits, and a licensed contractor will work within those rules and can address the food-source side of the problem at neighboring properties when the issue is community-wide.'
      },
      {
        q: 'How do I handle a copperhead at my Belle Meade or Radnor-area property?',
        a: 'Copperhead encounters are routine in the wooded properties of Belle Meade, Forest Hills, Oak Hill, the Radnor Lake and Warner Parks bluff edges, the Bells Bend and Bellevue hillsides, and the Beaman Park-adjacent Joelton properties — terrain that produces the rocky, brushy habitat copperheads use. Stay back, keep pets and children well away, and call a licensed wildlife contractor for identification and removal. The Eastern rat snake is by far the most frequently mis-identified non-venomous species in this county and accounts for many calls that turn out to be harmless. A licensed contractor will identify the species before handling. If a bite has occurred, treat it as a medical emergency — call 911 and get to a hospital with antivenom availability. Do not attempt cut-and-suck treatments, tourniquets, or self-relocation.'
      },
      {
        q: 'Is wildlife removal regulated in Davidson County?',
        a: 'Yes. Wildlife removal in Davidson County operates under three layers of regulation. State-level oversight comes from the Tennessee Wildlife Resources Agency (TWRA) Region II, Nashville office (headquartered in Davidson County), which administers the Nuisance Wildlife Control Operator (NWCO) certification required for commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons), the federally endangered Nashville crayfish in the Mill Creek system, the federally listed bats and mussels in the Cumberland system, and bald eagles at Old Hickory and Percy Priest Lakes. The Metropolitan Government of Nashville and Davidson County maintains its own municipal codes affecting trapping, firearm discharge, and rodenticide use inside the consolidated city limits, and the satellite cities of Belle Meade, Berry Hill, Forest Hills, Oak Hill, and Goodlettsville maintain additional municipal codes that apply on top of Metro\'s. Historic-overlay districts in East Nashville, Germantown, Edgefield, and Music Row require coordination with Metro Historic Zoning Commission review for visible structural changes during exclusion work. Metro Nashville Animal Care and Control handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in Davidson County?',
        a: 'Pricing varies significantly with the species, the extent of the intrusion, and how much exclusion work is needed to keep the animal out. A single squirrel or raccoon removal on a clean attic typically runs a few hundred dollars; a full bat colony exclusion with attic remediation, sanitization, and sealed entry points can run several thousand. Long-established Mexican free-tailed bat colonies in larger commercial structures, with full guano remediation, run higher. Urban Norway rat work in the downtown and East Nashville food-service corridors is typically priced as an ongoing service rather than a one-visit job, with bait-station rotations, exclusion sealing, and exterior pressure-reduction work coordinated across adjacent properties. Beaver and coyote work is priced by trap-set count and visit frequency, and copperhead removal is typically a flat per-visit charge. Historic-district work in East Nashville, Germantown, Edgefield, and Music Row can run higher because of the multi-entry-point profiles typical in pre-1900s housing and the coordination required with Metro Historic Zoning Commission for visible structural changes. The most accurate way to get a number is a free phone consult with a Davidson-based contractor — most quote at no cost over the phone once they understand the species and the property.'
      },
      {
        q: 'Are there protected species in Davidson County I should be aware of?',
        a: 'Yes. The Mill Creek watershed in eastern Davidson is the world\'s only documented habitat for the federally endangered Nashville crayfish — any in-stream work, bank stabilization, culvert replacement, or beaver-management activity in the Mill Creek system requires direct U.S. Fish & Wildlife Service Tennessee Field Office consultation. The Cumberland River and broader watershed support several federally listed freshwater mussels. The federally endangered gray bat and Indiana bat have documented summer feeding flights over the Cumberland corridor and may roost in caves on the western and southern edges of the county — any bat handling near these populations requires TWRA and U.S. Fish & Wildlife Service coordination. The tricolored bat is federally proposed for listing and is documented in middle Tennessee. Bald eagles nest at Old Hickory Lake and Percy Priest Lake and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by TWRA regulations during maternity season. Migratory birds (Canada geese, owls, hawks, woodpeckers, herons) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];
  } else if (countyName === 'Williamson County') {
    blockA = `Williamson County sits in the heart of Middle Tennessee's Nashville Basin, immediately south of Davidson County and the city of Nashville, with downtown Nashville about 20 miles north of the county seat in Franklin. With a population of ${county.population.toLocaleString()} — and consistently ranking among the wealthiest counties in the United States by median household income — Williamson runs from the affluent post-1990s subdivisions of Brentwood at the Davidson County line, through the historic Civil War-era core of downtown Franklin, the rapidly growing Cool Springs and Berry Farms commercial-residential corridors, and out into the rural Leiper's Fork, College Grove, Arrington, and Bethesda horse-country valleys, with Spring Hill, Thompson's Station, Nolensville, and Fairview filling the suburban edges. Established in ${county.established} and named for Founding Father Hugh Williamson, the county combines the Battle of Franklin's preserved 1864 battlefield landscape, antebellum farms in the western rural townships, and three decades of explosive suburban growth into one of the most distinctive residential wildlife removal markets in the Southeast.`;
    blockB = `${cap(county.regional_wildlife)}. Virginia opossums shelter under decks, porches, and crawl spaces across the older Brentwood and Franklin housing stock, and dead-animal calls run year-round given Williamson's near-continuous wildlife activity. Striped skunks are persistent under sheds and outbuildings throughout the rural and suburban-edge properties, and red and gray foxes routinely den under porches and storage buildings on the larger Leiper's Fork and Arrington properties. Snake calls beyond copperheads — primarily Eastern rat snakes (frequently mistaken for venomous), garter snakes, and brown watersnakes along the Harpeth corridor — concentrate in spring and fall around the wooded properties throughout the county. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Williamson County including ${top4cities}, plus Thompson's Station, Fairview, Arrington, College Grove, Leiper's Fork, and the unincorporated Bethesda, Triune, Grassland, and Cool Springs communities. The county's mix of high-end Brentwood subdivisions, the historic Franklin downtown core, the rapidly growing Cool Springs and Berry Farms commercial-residential districts, and the rural horse-country valleys of Leiper's Fork and College Grove — combined with the year-round wildlife activity that defines middle Tennessee's mild-winter climate — means contractors here handle a continuous mix of attic exclusion, copperhead and bat colony work, beaver flooding along the Harpeth, and aggressive coyote-management calls in the suburban greenways.`;
    metaTitle = `Williamson County Wildlife Removal — Franklin, Brentwood, Spring Hill TN`;
    metaDescription = `Licensed wildlife removal in Williamson County, TN — Franklin, Brentwood, Spring Hill, Nolensville & Fairview. Bats, coyotes, copperheads, raccoons. Same-day service.`;
    heroIntro = `Serving homeowners across <strong>Franklin</strong>, <strong>Brentwood</strong>, <strong>Spring Hill</strong>, <strong>Nolensville</strong>, and the <strong>Cool Springs</strong> corridor — same-day wildlife removal, exclusion, and attic remediation by licensed Tennessee contractors.`;

    geo = { lat: 35.92, lon: -86.87 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Williamson_County,_Tennessee',
    ];

    neighboringCounties = [
      { name: 'Davidson County',  slug: 'davidson-county',  anchor: 'Wildlife removal in Davidson County',  blurb: 'directly to the north — the city of Nashville and Metro Nashville suburbs' },
      { name: 'Rutherford County', slug: 'rutherford-county', anchor: 'Rutherford County wildlife services',  blurb: 'to the east, anchored by Murfreesboro' },
      { name: 'Maury County',     slug: 'maury-county',     anchor: 'Maury County animal removal',           blurb: 'to the south, sharing the rapidly growing Spring Hill corridor' },
      { name: 'Hickman County',   slug: 'hickman-county',   anchor: 'Hickman County wildlife removal',       blurb: 'to the west, the rural Western Highland Rim' },
      { name: 'Cheatham County',  slug: 'cheatham-county',  anchor: 'Cheatham County wildlife services',     blurb: 'to the northwest, along the lower Harpeth River' },
    ];

    extendedBody = `
      <h2>Williamson County's Geography Shapes Its Wildlife Activity</h2>
      <p>Williamson County sits squarely in the <strong>Nashville Basin</strong> — the limestone-floored interior lowland of Middle Tennessee — with the <strong>Western Highland Rim</strong> rising along the western edge of the county toward Hickman and the <strong>Harpeth River</strong> cutting from southeast to northwest directly through Franklin and Brentwood. The Harpeth is a designated Tennessee state scenic river, and its corridor — together with the smaller <strong>West Harpeth</strong> and <strong>Little Harpeth</strong> tributaries — is the dominant ecological feature of the county's residential landscape. Cedar-glade limestone outcrops along the Harpeth bluffs and the rugged hillsides of Leiper's Fork support the kind of rocky, brushy habitat that copperheads and timber rattlesnakes use, and the mature oak-hickory forest covering Brentwood's hill country and the rural western valleys produces the dense canopy that drives Williamson's heavy raccoon, squirrel, and bat call volume.</p>
      <p>Within or directly bordering the county sit several major public conservation lands and corridors: <strong>Timberland Park</strong> on the Natchez Trace Parkway, the <strong>Natchez Trace Parkway</strong> federal scenic byway across the southwest portion of the county, the <strong>Harpeth River State Park</strong> units strung along the river corridor (including Hidden Lake, Narrows of the Harpeth, and Newsom's Mill in adjacent Cheatham), and the city of Franklin's <strong>Pinkerton Park</strong> and <strong>Bicentennial Park</strong> green corridors along the Harpeth. The Civil War battlefield landscape of <strong>Carnton</strong>, the <strong>Carter House</strong>, and the preserved Franklin battlefield acreage adds another layer of wooded, low-density habitat directly inside the city limits — habitat that pushes wildlife squarely into the surrounding residential blocks.</p>

      <h3>Waterways That Move Wildlife Through the County</h3>
      <p>The Harpeth corridor is the dominant wildlife travel route, but Williamson is also drained by <strong>Spencer Creek</strong>, <strong>Murfree Branch</strong>, <strong>Mill Creek</strong> (headwaters), <strong>Wilson Creek</strong>, <strong>Brown's Creek</strong>, and <strong>Flat Creek</strong> — every one of which functions as a wildlife travel corridor connecting the rural western valleys to the dense suburban interior. <strong>Beavers</strong> move through these tributaries and routinely flood storm-detention ponds, walking-path culverts, and low-lying yards in the Brentwood subdivisions along the Little Harpeth and in the Cool Springs basin. River otters use the Harpeth corridor and the lower Harpeth tributaries. The Harpeth's clear-water riffle stretches and the cedar-glade pools along the river support a regionally significant freshwater mussel and darter fauna, and several of those species are federally listed — meaning any in-stream or bank work near the river corridor is subject to additional federal habitat protections.</p>

      <h2>Wildlife Species Present in Williamson County</h2>
      <p>Williamson residents most frequently call about animals that have moved from these natural corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — the dominant attic and chimney intruder across Brentwood, Franklin, and the suburban subdivisions</li>
        <li><strong>Eastern gray squirrels</strong> — constant pressure across the mature oak-hickory canopy in Brentwood, the older Franklin neighborhoods, and the Cool Springs subdivisions</li>
        <li><strong>Big brown bats, Mexican (Brazilian) free-tailed bats, and evening bats</strong> — maternity colonies in older brick housing in downtown Franklin and the original 1950s-1970s Brentwood subdivisions, plus Mexican free-tailed colonies in larger Cool Springs commercial structures</li>
        <li><strong>Eastern coyotes</strong> — now firmly established in every subdivision from Brentwood through Franklin and Cool Springs, using the greenways, golf courses, and creek corridors as travel routes and den sites</li>
        <li><strong>Copperheads</strong> — the dominant venomous snake call, concentrated in Leiper's Fork, the wooded Brentwood hillsides off Old Hickory Boulevard and Concord Road, and the Harpeth River bluff properties</li>
        <li><strong>Beavers and river otters</strong> in the Harpeth and Little Harpeth tributaries</li>
        <li><strong>Woodchucks (groundhogs)</strong> — burrow damage to lawns, foundation plantings, and equestrian outbuildings across the rural-edge properties of Leiper's Fork, College Grove, and Arrington</li>
        <li><strong>Striped skunks, red foxes, and gray foxes</strong> — denning under porches, sheds, and storage buildings throughout the rural and suburban-edge properties</li>
        <li><strong>Norway rats</strong> — persistent in the older commercial corridors of downtown Franklin and the food-service blocks of Cool Springs</li>
        <li><strong>White-tailed deer</strong> — exceptionally high density across the wooded subdivisions and rural valleys; vehicle-collision rates rank among the highest in middle Tennessee, but deer fall under TWRA management rather than the private removal industry</li>
        <li>Snakes encountered residentially are dominated by the <strong>Eastern rat snake</strong> (frequently mistaken for venomous), the <strong>northern copperhead</strong>, <strong>brown watersnakes</strong> along the Harpeth, and common <strong>garter snakes</strong>. <strong>Timber rattlesnakes</strong> occur but are essentially restricted to the rugged ridgeline habitat on the western edge of the county — encounters at residential properties are uncommon.</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Williamson Job Mix</h2>
      <p>Several patterns in Williamson's call volume are distinctive enough to call out:</p>

      <h3>Coyote management in Brentwood and Franklin greenways</h3>
      <p>Coyote sightings now occur in nearly every subdivision in the county, with the heaviest call density in Brentwood east of I-65, the Cool Springs basin, and the Franklin subdivisions along the Harpeth greenway system. Most calls are driven by missing cats, daytime sightings near schools and parks, or visible den activity in the stormwater easements that thread between developments. Coyotes are using the city of Brentwood's extensive greenway network, the Cool Springs creek corridors, and the wooded edges of the Carnton and Carter House battlefield landscape as travel routes and den sites. Removal is rarely lethal — most resolutions involve hazing, exclusion of food sources (pet food left out, accessible trash, fallen fruit), and disturbance of confirmed den sites. A licensed contractor can also work the food-source side of the problem at neighboring properties when the issue is community-wide.</p>

      <h3>Bats in historic downtown Franklin and original Brentwood subdivisions</h3>
      <p>The pre-1970s housing stock in <strong>downtown Franklin's historic district</strong>, the original Brentwood subdivisions along Old Hickory Boulevard and Granny White Pike, and the older Cool Springs farmhouse remnants is the classic substrate for big brown bat maternity colonies — louvered gable vents, original wood-shake roofing, and decades of unmaintained soffits. Mexican free-tailed bats form larger colonies (sometimes 100-500 individuals) in larger commercial structures and historic public buildings throughout downtown Franklin and the Cool Springs corridor, and the guano accumulation in long-occupied roosts can be substantial. TWRA restricts active exclusion during the bat maternity period (roughly mid-May through early August) to protect non-volant pups, so most exclusion work is scheduled outside that window.</p>

      <h3>Copperhead removal in Leiper's Fork and Harpeth bluff properties</h3>
      <p>Copperhead encounters are routine in the wooded properties of Leiper's Fork, the Brentwood hillside subdivisions backing onto the Harpeth bluffs, and the limestone-outcrop edges along the river corridor — terrain that produces the rocky, brushy habitat copperheads use. Encounters peak in spring and early fall when daytime temperatures drive snakes to bask on warm surfaces (rock retaining walls, brick patios, mulch beds, paved walkways). A licensed contractor will identify the species before handling — the Eastern rat snake is the most frequently mis-identified non-venomous species in this county — and coordinate with local emergency services for any envenomation concern.</p>

      <h3>Beaver flooding along the Harpeth tributaries</h3>
      <p>Subdivisions along the Little Harpeth, Spencer Creek, and the smaller Brentwood and Cool Springs tributaries see recurring beaver-related flooding of yards, walking paths, greenway culverts, and storm-detention ponds. Most resolutions involve some combination of trapping and the installation of dam-leveler devices to manage water levels rather than full beaver removal. Work in or directly adjacent to the Harpeth main stem may require coordination with TWRA and the Tennessee Department of Environment and Conservation given the river's state scenic designation and the federally listed mussel and darter species that occur in the system.</p>

      <h3>Groundhog damage on the Leiper's Fork and College Grove estates</h3>
      <p>Woodchucks (groundhogs) burrow under outbuildings, equestrian sheds, foundation plantings, and the manicured turf of the larger residential estates throughout the rural western half of the county. The resulting holes are an active liability on horse-property and pasture work — a stepped-in groundhog burrow can lame a horse or break an ankle. Most management involves trapping and burrow exclusion rather than relocation.</p>

      <h2>Federally Protected Species in the Williamson Watersheds</h2>
      <p>The Harpeth River and its tributaries support several federally protected aquatic species that affect any in-stream or bank work in the county. The <strong>Nashville crayfish</strong> (federally endangered) is documented in several Mill Creek-system tributaries on the eastern edge of Williamson, and several federally listed <strong>freshwater mussels and darters</strong> occur in the Harpeth proper. The <strong>gray bat</strong> (federally endangered) and <strong>Indiana bat</strong> (federally endangered) have documented summer feeding flights over the Harpeth and may roost in caves on the western edge of the county — bat handling near these populations requires TWRA and U.S. Fish & Wildlife Service coordination. The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing and is documented in middle Tennessee. <strong>Bald eagles</strong> remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act and are nesting at increasing density on the larger Tennessee impoundments within driving range. None of this affects most residential work — but contractors operating in the county are required to know which species can be handled directly and which require state or federal coordination.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Williamson County Animal Center</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, groundhogs, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong>Tennessee Wildlife Resources Agency (TWRA) Region II — Nashville office</strong>, which administers the Nuisance Wildlife Control Operator (NWCO) certification required of commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats during maternity periods, all migratory birds (Canada geese, owls, hawks, woodpeckers), and the federally listed bats, mussels, darters, and crayfish in the local watersheds. The cities of Franklin and Brentwood maintain their own municipal codes that affect wildlife work — particularly around discharge of firearms and trapping inside city limits — and the historic districts of downtown Franklin require coordination with city historic-preservation review for any visible structural changes during exclusion work. Every contractor in this directory operating in Williamson County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Williamson County, Tennessee?',
        a: 'In residential calls across Williamson County, raccoons, Eastern gray squirrels, Virginia opossums, big brown bats, and woodchucks (groundhogs) make up the bulk of attic and yard intrusions. Snake calls — primarily Eastern rat snakes and northern copperheads — concentrate around the wooded properties of Leiper\'s Fork, the Brentwood hillside subdivisions, and the Harpeth River bluffs. Coyotes are now firmly established across Brentwood, Franklin, and the Cool Springs corridor. Beavers drive most of the water-related complaints in the Brentwood and Cool Springs subdivisions along the Harpeth tributaries. Mexican free-tailed bat colonies in larger commercial structures throughout Cool Springs and downtown Franklin are a regionally distinctive call type. Larger species — white-tailed deer, the occasional black bear that wanders through the western Hickman County edge, and migratory waterfowl — fall under direct TWRA management rather than the private removal industry.'
      },
      {
        q: 'Are coyotes a problem in Brentwood and Franklin?',
        a: 'Yes — coyote sightings are now routine across nearly every subdivision in Brentwood, Franklin, and the Cool Springs corridor, with the heaviest activity in the greenway-adjacent neighborhoods east of I-65 and the Cool Springs basin. Coyotes use the city of Brentwood\'s greenway network, the Cool Springs creek corridors, and the wooded battlefield landscape around Carnton and the Carter House as travel routes and den sites. The most common reasons residents call are missing cats, daytime sightings near schools and parks, and visible den activity in stormwater easements. Resolutions are rarely lethal — they typically involve hazing, removing food sources (pet food left out, accessible trash, fallen fruit), and disrupting confirmed den sites. A licensed contractor can also work the food-source side of the problem at neighboring properties when the issue is community-wide.'
      },
      {
        q: 'What should I do about bats in my Franklin or Brentwood attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Tennessee carry rabies risk, are protected by state and federal regulations during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. Williamson\'s pre-1970s housing stock — downtown Franklin\'s historic district, the original Brentwood subdivisions along Old Hickory Boulevard and Granny White Pike, and the older Cool Springs farmhouse remnants — is the classic substrate for big brown bat maternity colonies forming in louvered gable vents and original wood-shake roofing. Mexican free-tailed bat colonies in larger commercial structures can produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion. TWRA restricts active exclusion during the maternity period (roughly mid-May through early August) to protect non-volant pups. A licensed contractor will typically schedule work for August through April, install one-way exit devices, and seal the structure once the colony has been confirmed to have left.'
      },
      {
        q: 'How do I handle a copperhead at my Leiper\'s Fork or Brentwood property?',
        a: 'Copperhead encounters are routine in the wooded properties of Leiper\'s Fork, the Brentwood hillside subdivisions backing onto the Harpeth bluffs, and the limestone-outcrop edges along the river — terrain that produces the rocky, brushy habitat copperheads use. Stay back, keep pets and children well away, and call a licensed wildlife contractor for identification and removal. The Eastern rat snake is by far the most frequently mis-identified non-venomous species in this county and accounts for many calls that turn out to be harmless. A licensed contractor will identify the species before handling. If a bite has occurred, treat it as a medical emergency — call 911 and get to a hospital with antivenom availability. Do not attempt cut-and-suck treatments, tourniquets, or self-relocation.'
      },
      {
        q: 'Is wildlife removal regulated in Williamson County?',
        a: 'Yes. Wildlife removal in Williamson County operates under three layers of regulation. State-level oversight comes from the Tennessee Wildlife Resources Agency (TWRA) Region II, Nashville office, which administers the Nuisance Wildlife Control Operator (NWCO) certification required for commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers), and the federally listed bats, mussels, darters, and crayfish in the local watersheds. The cities of Franklin and Brentwood maintain their own municipal codes that affect trapping and firearm discharge within city limits, and historic-district work in downtown Franklin requires coordination with city historic-preservation review for any visible structural changes. Williamson County Animal Center handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in Williamson County?',
        a: 'Pricing varies significantly with the species, the extent of the intrusion, and how much exclusion work is needed to keep the animal out. A single squirrel or raccoon removal on a clean attic typically runs a few hundred dollars; a full bat colony exclusion with attic remediation, sanitization, and sealed entry points can run several thousand. Long-established Mexican free-tailed bat colonies in larger commercial structures, with full guano remediation, run higher. Beaver and coyote work is priced by trap-set count and visit frequency, and copperhead removal is typically a flat per-visit charge. Historic-district work in downtown Franklin can run higher because of the multi-entry-point profiles typical in pre-1900s housing and the coordination required with city historic-preservation review. The most accurate way to get a number is a free phone consult with a Williamson-based contractor — most quote at no cost over the phone once they understand the species and the property.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Tennessee?',
        a: 'For most species in Williamson County, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular must be scheduled outside the maternity period (roughly mid-May through early August) to avoid trapping non-volant pups inside the structure. Squirrel and raccoon exclusion is best handled outside their main denning seasons (February through April for both species in middle Tennessee), though urgent intrusions can be addressed any time of year using one-way doors that allow animals to exit but not return. Snake calls and emergency removals run year-round; copperhead activity peaks in spring (April-June) and again in early fall. Tennessee\'s mild winters keep wildlife active twelve months a year across the Nashville Basin.'
      },
      {
        q: 'Are there protected species in Williamson County I should be aware of?',
        a: 'Yes. The Harpeth River and its tributaries support several federally protected aquatic species including federally listed freshwater mussels, darters, and the Nashville crayfish (in the eastern Mill Creek tributaries). The federally endangered gray bat and Indiana bat have documented summer feeding flights over the Harpeth corridor and may roost in caves on the county\'s western edge — any bat handling near these populations requires TWRA and U.S. Fish & Wildlife Service coordination. The tricolored bat is federally proposed for listing and is documented in middle Tennessee. Bald eagles are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by TWRA regulations during maternity season. Migratory birds (Canada geese, owls, hawks, woodpeckers, herons) require federal Migratory Bird Treaty Act permits for any active take. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];
  } else if (countyName === 'Shelby County') {
    blockA = `Shelby County sits on the Mississippi River bluffs of southwest Tennessee, where the city of Memphis occupies the fourth Chickasaw Bluff above the river and the rest of the county runs east across the Mississippi alluvial plain into the Wolf River, Loosahatchie River, and Nonconnah Creek bottomlands. With a population of ${county.population.toLocaleString()} — the largest county in Tennessee and one of the largest metropolitan markets between Nashville and Dallas — Shelby runs from the pre-1900s Victorian South Bluffs and the Pinch District, through the mature-canopy Midtown belt of Cooper-Young, Central Gardens, Evergreen, and Vollintine-Evergreen, into the post-war ranch-and-split-level subdivisions of Frayser, Raleigh, Whitehaven, and Hickory Hill, the East Memphis old-money corridors of Audubon Park, Chickasaw Gardens, and Galloway Gardens, and out into the rapidly growing 1990s-2020s suburbs of Cordova, Bartlett, Collierville, Germantown, Arlington, and Lakeland. Established in ${county.established} and named for Tennessee governor and Battle of King's Mountain veteran Isaac Shelby, the county anchors a distinctive wildlife removal market shaped by Mississippi River bottomland, a deep urban housing stock, and the 4,500-acre Shelby Farms Park sitting in the geographic center of the metro. The river corridor, the Wolf River Greenway, and the Nonconnah Creek system push wildlife pressure through the residential interior in ways no other Tennessee county sees.`;
    blockB = `${cap(county.regional_wildlife)}. Virginia opossums shelter under decks, porches, and crawl spaces across the older Midtown, Frayser, Whitehaven, and Raleigh housing stock, and dead-animal calls run year-round given Shelby's near-continuous urban wildlife activity and humid subtropical climate. Striped skunks are persistent under porches and storage buildings throughout the post-war ranch belt countywide, and red and gray foxes routinely den under decks and outbuildings in East Memphis, Cordova, and the Lakeland and Arlington semi-rural edges. Snake calls beyond cottonmouths and copperheads — primarily Eastern rat snakes (frequently mistaken for venomous), garter snakes, Mississippi green watersnakes along the Wolf and Mississippi corridors, and the diamondback and broad-banded watersnakes of the river bottoms — concentrate in spring and fall around the wooded properties throughout the county. River otters use the Mississippi and Wolf River corridors. The Wolf River and Mississippi systems support federally listed freshwater mussels and the alligator snapping turtle, and any in-stream or bank work in those systems requires federal coordination. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Shelby County including ${top4cities}, plus Arlington, Millington, Lakeland, Cordova, Eads, and the Memphis neighborhoods of Midtown, Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, the South Bluffs, Downtown, the Pinch District, Mud Island, Harbor Town, the Medical Center, the Highland Strip near the University of Memphis, Frayser, Raleigh, Whitehaven, Hickory Hill, Berclair, Binghampton, Hyde Park, South Memphis, Orange Mound, Soulsville, Audubon Park, Chickasaw Gardens, Galloway Gardens, East Memphis, Parkway Village, and Westwood. The county's mix of Mississippi River bluff and bottomland habitat, dense pre-1900s urban housing, mid-century post-war ranch belt, rapidly growing eastern suburbs, and the 4,500-acre Shelby Farms Park anchoring the geographic center of the metro — combined with the year-round wildlife activity that defines West Tennessee's humid subtropical climate — means contractors here handle the heaviest mix of urban Norway rat and roof rat work in Tennessee, large bat colony exclusion in pre-1920s brick housing, cottonmouth removal along the Wolf River and Nonconnah Creek bottomlands, raccoon attic exclusion across the Midtown and East Memphis canopy, and aggressive armadillo damage on the irrigated lawns of East Memphis, Germantown, and Collierville.`;
    metaTitle = `Shelby County Wildlife Removal — Memphis, Bartlett, Collierville, Germantown TN`;
    metaDescription = `Licensed wildlife removal in Shelby County, TN — Memphis, Bartlett, Collierville, Germantown, Cordova & Arlington. Rats, bats, raccoons, cottonmouths, armadillos. Same-day service.`;
    heroIntro = `Serving homeowners across <strong>Memphis</strong>, <strong>Bartlett</strong>, <strong>Collierville</strong>, <strong>Germantown</strong>, <strong>Cordova</strong>, <strong>Arlington</strong>, and the <strong>Midtown</strong> and <strong>East Memphis</strong> corridors — same-day wildlife removal, exclusion, and attic remediation by licensed Tennessee contractors.`;

    geo = { lat: 35.18, lon: -89.99 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Shelby_County,_Tennessee',
      'https://en.wikipedia.org/wiki/Memphis,_Tennessee',
    ];

    neighboringCounties = [
      { name: 'Tipton County',     slug: 'tipton-county',     anchor: 'Wildlife removal in Tipton County',     blurb: 'directly to the north along the Mississippi River, anchored by Covington and Atoka' },
      { name: 'Fayette County',    slug: 'fayette-county',    anchor: 'Fayette County wildlife services',       blurb: 'to the east, the rapidly growing Somerville/Oakland corridor and the upper Wolf River' },
      { name: 'DeSoto County (MS)', slug: 'desoto-county',    anchor: 'DeSoto County animal removal',           blurb: 'directly to the south across the Mississippi state line — Southaven, Olive Branch, Horn Lake' },
      { name: 'Crittenden County (AR)', slug: 'crittenden-county', anchor: 'Crittenden County wildlife removal', blurb: 'across the Mississippi River to the west — West Memphis and the Arkansas bottomland' },
    ];

    extendedBody = `
      <h2>Shelby County's Geography Shapes Its Wildlife Activity</h2>
      <p>Shelby County is the only Tennessee county that fronts the <strong>Mississippi River</strong>, and that single fact reshapes its wildlife profile from top to bottom. The city of Memphis sits on the <strong>fourth Chickasaw Bluff</strong>, a 100-foot loess ridge rising directly above the river — the only natural high ground for hundreds of miles of Mississippi alluvial plain — and the rest of the county slopes east across the <strong>Mississippi alluvial plain</strong> into the bottomland corridors of the <strong>Wolf River</strong>, <strong>Loosahatchie River</strong>, and <strong>Nonconnah Creek</strong>. The Wolf cuts west across central Shelby through Collierville, Germantown, and Cordova before emptying into the river at the Wolf River Harbor; the Loosahatchie runs across northern Shelby through Millington and Bartlett; the Nonconnah runs across southern Shelby through Whitehaven, Hickory Hill, and South Memphis. Each one is a continuous wildlife travel corridor that pushes raccoons, opossums, beavers, river otters, coyotes, cottonmouths, and the county's growing armadillo population from the bottomland forest directly into the residential interior.</p>
      <p>Within or directly bordering the county sit several major public conservation lands: <strong>Shelby Farms Park</strong> (4,500+ acres in the geographic center of the county — one of the largest urban parks in the United States, anchoring a wildlife corridor that connects to the Wolf River Greenway and the Cordova and Germantown suburbs), <strong>Overton Park</strong> (342 acres of mature old-growth forest in Midtown, including the <strong>Old Forest State Natural Area</strong>), <strong>Meeman-Shelby Forest State Park</strong> (12,500+ acres of Mississippi River bottomland forest in northwest Shelby — a major black bear and bald eagle dispersal corridor), <strong>T.O. Fuller State Park</strong> (the second state park ever opened to African American visitors in the United States, on the southwest river-bluff edge), the <strong>Wolf River Wildlife Management Area</strong> east of Collierville, and the <strong>Lucius Burch State Natural Area</strong>. The Mississippi River bluffs and the Chickasaw Bluffs escarpment running through downtown and South Memphis add another layer of wooded, low-density habitat directly inside the city limits — habitat that pushes wildlife squarely into the surrounding residential blocks.</p>

      <h3>Waterways That Move Wildlife Through the County</h3>
      <p>The Mississippi corridor is the dominant wildlife travel route, but Shelby is also drained by the <strong>Wolf River</strong> and its tributaries (Cypress Creek, Grays Creek, Fletcher Creek), the <strong>Loosahatchie River</strong>, the <strong>Nonconnah Creek</strong> system (Cane Creek, Lateral A, Johns Creek), and a network of smaller drainages — every one of which functions as a wildlife travel corridor connecting the bottomland forest to the dense residential interior. <strong>Beavers</strong> move through these tributaries and routinely flood storm-detention ponds, walking-path culverts, and low-lying yards across the Cordova, Bartlett, and Germantown subdivisions along the Wolf and through the Whitehaven and Hickory Hill blocks along Nonconnah Creek. <strong>River otters</strong> use the Mississippi and Wolf River corridors and increasingly appear in the Shelby Farms Park lakes. The <strong>Wolf River and Mississippi River systems</strong> support a regionally significant freshwater mussel and aquatic-species fauna — <strong>several federally listed mussels</strong> occur in the lower Wolf and the Mississippi proper, and the <strong>alligator snapping turtle</strong> (state-listed in need of management) is documented in the Wolf and the Mississippi backwaters at Meeman-Shelby — meaning any in-stream or bank work in these systems is subject to additional state and federal habitat protections.</p>

      <h2>Wildlife Species Present in Shelby County</h2>
      <p>Shelby residents most frequently call about animals that have moved from these urban parks and river corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Norway rats</strong> — the highest-volume call species in the metro, with the densest pressure in Tennessee across the Beale Street and South Main entertainment corridor, the Cooper-Young and Overton Square food-service blocks, the Madison Avenue restaurant strip, the older South Memphis and Frayser commercial corridors, the Highland Strip near the University of Memphis, and the older Madison Heights and Binghampton blocks</li>
        <li><strong>Roof rats</strong> — documented across the older Midtown housing belt (Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen) and spreading aggressively over the past decade — requires different baiting and exclusion approaches than Norway rats</li>
        <li><strong>Raccoons</strong> — heavy attic and chimney call volume across Midtown, East Memphis, Frayser, Whitehaven, Raleigh, Hickory Hill, Cordova, Bartlett, Collierville, and Germantown</li>
        <li><strong>Eastern gray squirrels</strong> — constant pressure across the mature canopy of Midtown (Cooper-Young, Central Gardens, Evergreen), the Overton Park edge, and the older East Memphis subdivisions of Audubon Park, Chickasaw Gardens, and Galloway Gardens</li>
        <li><strong>Big brown bats, Mexican (Brazilian) free-tailed bats, and evening bats</strong> — heavy maternity colonies in the pre-1920s brick housing of Central Gardens, Cooper-Young, Evergreen, the Pinch District, the South Bluffs Victorian belt, and the original 1950s East Memphis ranches; Mexican free-tailed colonies in larger commercial structures throughout downtown, the Pyramid area, the Medical Center, and the older South Memphis warehouse blocks can run into the thousands of individuals</li>
        <li><strong>Eastern coyotes</strong> — now firmly established across every Shelby suburb, using the Wolf River Greenway, Shelby Farms Park, the Nonconnah Creek corridor, and the Loosahatchie River corridor as travel routes and den sites</li>
        <li><strong>Cottonmouths (Western cottonmouth, <em>Agkistrodon piscivorus leucostoma</em>)</strong> — the dominant venomous snake call along the Wolf River, Loosahatchie River, and Nonconnah Creek bottomlands, the Mississippi River floodplain at Meeman-Shelby Forest, and the lakefront edges of T.O. Fuller State Park; this is what makes Shelby distinct from the Nashville Basin counties to the east where copperheads dominate venomous snake calls</li>
        <li><strong>Copperheads</strong> — present in the wooded uplands of east Shelby (Collierville, Germantown, Cordova, Lakeland, Arlington) and the bluff-edge properties along the Mississippi River escarpment</li>
        <li><strong>Beavers and river otters</strong> in the Mississippi, Wolf, Loosahatchie, and Nonconnah systems and the Shelby Farms Park lakes</li>
        <li><strong>Nine-banded armadillos</strong> — moved aggressively north into Shelby over the past 15 years and now generate sustained call volume across the irrigated lawns of East Memphis, Germantown, Collierville, and Cordova; rooting damage to lawns, foundation plantings, and golf courses is the dominant complaint</li>
        <li><strong>Woodchucks (groundhogs)</strong> — burrow damage to lawns, foundation plantings, and outbuildings across the Cordova, Bartlett, Lakeland, and Arlington 1990s-2010s subdivisions and the rural Eads edge</li>
        <li><strong>Striped skunks, red foxes, and gray foxes</strong> — denning under porches, sheds, and storage buildings throughout the Frayser, Whitehaven, Raleigh, and Hickory Hill post-war housing stock and the Cordova and Bartlett 1990s subdivisions</li>
        <li><strong>White-tailed deer</strong> — heavy density across Meeman-Shelby Forest, the Wolf River bottomland, the Loosahatchie River corridor, and the Nonconnah greenbelts; vehicle-collision rates rank among the highest in West Tennessee, but deer fall under TWRA management rather than the private removal industry</li>
        <li><strong>Federally listed bats</strong> — the federally proposed tricolored bat is documented across the Mississippi bottomland forest at Meeman-Shelby and the Wolf River corridor; the federally endangered Indiana bat has been historically documented in West Tennessee bottomland forest</li>
        <li>Snakes encountered residentially are dominated by the <strong>Eastern rat snake</strong> (frequently mistaken for venomous), the <strong>Western cottonmouth</strong> in river bottoms, the <strong>northern copperhead</strong> on uplands, <strong>Mississippi green watersnakes</strong> along the Wolf and Mississippi, and common <strong>garter snakes</strong>. <strong>Timber rattlesnakes</strong> are rare but documented in the most rugged wooded ridge habitat at Meeman-Shelby Forest.</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Shelby County Job Mix</h2>
      <p>Several patterns in Shelby's call volume are distinctive enough to call out:</p>

      <h3>Norway and roof rat control across downtown, Midtown, and the food-service corridors</h3>
      <p>Shelby County carries the heaviest urban rat pressure in Tennessee — heavier than Davidson, and concentrated along Beale Street and South Main, the Cooper-Young and Overton Square food-service blocks, the Madison Avenue restaurant strip, the older South Memphis and Frayser commercial corridors, the Highland Strip near the University of Memphis, and the Binghampton and Berclair blocks. Most calls are driven by burrow systems in the alley-and-dumpster gaps behind restaurants and bars, by the pre-1900s combined sewer infrastructure beneath downtown and the older commercial neighborhoods, and by the Mississippi River and Wolf River Harbor edge that supports a continuous waterfront rat population. Roof rats — a separate species with a different exclusion profile — are documented across the older Midtown housing belt (Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen) and have been spreading aggressively over the past decade, which means a Midtown rat call now requires species verification before treatment because Norway rat baiting and roof rat baiting work differently. Effective control is rarely a single visit — it requires bait-station systems coordinated across adjacent properties, structural sealing of foundation gaps and utility penetrations, and exterior pressure reduction from neighboring food-source properties.</p>

      <h3>Bats in pre-1920s Midtown brick and South Bluffs Victorian housing stock</h3>
      <p>The pre-1920s housing stock in Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, the Pinch District, the South Bluffs Victorian belt, the Madison Heights blocks, and the original 1950s East Memphis ranches in Audubon Park and Chickasaw Gardens is the classic substrate for big brown bat and Mexican free-tailed bat maternity colonies — louvered gable vents, original wood-shake or slate roofing, decades of unmaintained soffits, and the brick-and-stone parapet walls common to the older commercial structures. Mexican free-tailed bats form the larger colonies (sometimes 1,000-3,000 individuals or more) in larger commercial structures throughout downtown, the Pyramid area, the Medical Center, and the older South Memphis warehouse blocks, and the guano accumulation in long-occupied roosts can be substantial enough to require HEPA-equipped decontamination after exclusion. TWRA restricts active exclusion during the bat maternity period (roughly mid-May through early August) to protect non-volant pups, so most exclusion work is scheduled outside that window.</p>

      <h3>Cottonmouth removal along the Wolf River and Nonconnah Creek bottomlands</h3>
      <p>Shelby is the only metro in middle or West Tennessee where <strong>cottonmouth</strong> is the dominant venomous snake call rather than copperhead. The Western cottonmouth (<em>Agkistrodon piscivorus leucostoma</em>) is concentrated along the Wolf River bottomland (particularly in the Collierville, Germantown, and Cordova greenway corridors), the Loosahatchie corridor (Bartlett and Millington), the Nonconnah Creek system (Whitehaven, Hickory Hill, South Memphis), the Mississippi River floodplain at Meeman-Shelby Forest, and the lakefront edges of T.O. Fuller State Park. Encounters peak in spring (April-June) and again in early fall when daytime temperatures drive snakes to bask. <strong>Eastern rat snakes, Mississippi green watersnakes, diamondback watersnakes, and broad-banded watersnakes are routinely mistaken for cottonmouths in this county</strong> — non-venomous watersnakes outnumber cottonmouths in most calls, and a licensed contractor will identify the species before handling. Copperheads are present in the wooded uplands of east Shelby and the bluff-edge properties along the Mississippi escarpment but are a smaller share of the snake call mix than they are east of the Tennessee River. If a bite has occurred, treat it as a medical emergency — call 911 and get to a hospital with antivenom availability.</p>

      <h3>Armadillo damage on the irrigated lawns of East Memphis, Germantown, and Collierville</h3>
      <p>Nine-banded armadillos moved aggressively north into Shelby County beginning in the late 2000s and now generate year-round complaint volume that did not exist in this market in 2010. The dominant complaint is rooting damage to lawns, foundation plantings, mulch beds, and golf courses across East Memphis (Audubon Park, Chickasaw Gardens, Galloway Gardens), Germantown, Collierville, and the irrigated subdivisions of Cordova and Bartlett. Armadillos forage by scent for grubs, earthworms, and beetle larvae and tear up irrigated turf in 2-6 inch divots overnight; in established yards the damage can run into thousands of square feet across a single season. Standard control is trapping (armadillos do not respond to repellents) and habitat modification — reducing irrigation frequency and treating for grub populations.</p>

      <h3>Beaver flooding along the Wolf, Loosahatchie, and Nonconnah systems</h3>
      <p>Subdivisions along the Wolf River (Cordova, Bartlett, Germantown, Collierville), the Loosahatchie (Millington, Bartlett, north Shelby), the Nonconnah Creek system (Whitehaven, Hickory Hill, South Memphis), and the lakes within Shelby Farms Park see recurring beaver-related flooding of yards, walking paths, greenway culverts, and storm-detention ponds. Most resolutions involve some combination of trapping and the installation of dam-leveler devices to manage water levels rather than full beaver removal. Work in or directly adjacent to the Wolf River main stem or the Mississippi River may require coordination with TWRA and the U.S. Army Corps of Engineers given the navigation infrastructure on the Mississippi and the federally listed mussel species in the lower Wolf.</p>

      <h2>Federally Protected Species in the Shelby County Watersheds</h2>
      <p>The Mississippi River and Wolf River systems in Shelby County support several federally protected aquatic species that affect any in-stream or bank work in the county. Several federally listed <strong>freshwater mussels</strong> occur in the lower Wolf and the Mississippi proper. The <strong>alligator snapping turtle</strong> (<em>Macrochelys temminckii</em>) is documented in the Wolf River and the Mississippi backwaters at Meeman-Shelby and is state-listed in need of management. The federally proposed <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is documented across the Mississippi bottomland forest at Meeman-Shelby and the Wolf River corridor; the federally endangered <strong>Indiana bat</strong> has been historically documented in West Tennessee bottomland forest, and any work where Indiana bat presence is plausible requires elevated federal protocol. <strong>Bald eagles</strong> nest at increasing density along the Mississippi River and at Meeman-Shelby Forest and remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. None of this affects most residential work — but contractors operating in the county are required to know which species can be handled directly and which require state or federal coordination.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Memphis Animal Services</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, groundhogs, skunks, armadillos, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong>Tennessee Wildlife Resources Agency (TWRA) Region I — Jackson office</strong>, which administers West Tennessee operations including all of Shelby County (note: this is a different region than Davidson and Williamson, which fall under TWRA Region II in Nashville). TWRA administers the Nuisance Wildlife Control Operator (NWCO) certification required of commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats during maternity periods, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons, the Mississippi flyway waterfowl), the federally listed bats and freshwater mussels in the local watersheds, and bald eagles along the Mississippi and at Meeman-Shelby. The <strong>City of Memphis</strong> maintains its own municipal codes affecting trapping, firearm discharge, and rodenticide use inside city limits, and the suburban municipalities of Bartlett, Collierville, Germantown, Arlington, Millington, and Lakeland maintain additional municipal codes that apply on top of Memphis's. Historic-overlay districts in <strong>Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, and the South Bluffs</strong> require coordination with the Memphis Landmarks Commission for visible structural changes during exclusion work. Every contractor in this directory operating in Shelby County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Shelby County, Tennessee?',
        a: 'In residential and commercial calls across Shelby County, Norway rats are the dominant urban nuisance species — concentrated along Beale Street and South Main, the Cooper-Young and Overton Square food-service blocks, the Madison Avenue restaurant strip, the older South Memphis and Frayser commercial corridors, the Highland Strip near the University of Memphis, and the older Madison Heights and Binghampton blocks. Roof rats are a separate problem documented across the older Midtown housing belt (Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen). Raccoons, Eastern gray squirrels, Virginia opossums, big brown bats, and Mexican free-tailed bats make up the bulk of attic and chimney intrusions across the older Midtown and East Memphis housing stock. Cottonmouths are the dominant venomous snake call along the Wolf River, Loosahatchie River, and Nonconnah Creek bottomlands — making Shelby distinct from the Nashville Basin counties to the east where copperheads dominate venomous snake calls. Coyotes are now firmly established across every Shelby suburb. Nine-banded armadillos generate sustained year-round call volume on the irrigated lawns of East Memphis, Germantown, and Collierville. Beavers drive most of the water-related complaints along the Wolf, Loosahatchie, and Nonconnah systems. Larger species — white-tailed deer at Meeman-Shelby Forest and the Wolf River bottomland, the very rare black bear that wanders from the Mississippi side of the river, and migratory waterfowl on the Mississippi flyway — fall under direct TWRA management rather than the private removal industry.'
      },
      {
        q: 'How serious is the rat problem in Memphis, Midtown, and the food-service corridors?',
        a: 'Shelby County carries the heaviest urban rat pressure in Tennessee — heavier than Davidson County. Norway rats are concentrated along Beale Street and South Main, the Cooper-Young and Overton Square food-service blocks, the Madison Avenue restaurant strip, the older South Memphis and Frayser commercial corridors, the Highland Strip near the University of Memphis, and the Binghampton and Berclair blocks — driven by burrow systems in the alley-and-dumpster gaps behind restaurants and bars, the pre-1900s combined sewer infrastructure beneath downtown, and the Mississippi River and Wolf River Harbor edge that supports a continuous waterfront rat population. Roof rats are a separate problem documented across the older Midtown housing belt (Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen) and have been spreading aggressively over the past decade — which means a Midtown rat call now requires species verification before treatment because Norway rat and roof rat baiting work differently. Effective control is rarely a single visit — it requires bait-station systems coordinated across adjacent properties, structural sealing of foundation gaps and utility penetrations, and exterior pressure reduction from neighboring food-source properties.'
      },
      {
        q: 'What should I do about bats in my Cooper-Young or Central Gardens attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Tennessee carry rabies risk, are protected by state and federal regulations during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. Shelby\'s pre-1920s housing stock — Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, the Pinch District, the South Bluffs Victorian belt, and the original 1950s East Memphis ranches in Audubon Park and Chickasaw Gardens — is the classic substrate for big brown bat and Mexican free-tailed bat maternity colonies forming in louvered gable vents and original wood-shake or slate roofing. Mexican free-tailed bat colonies in larger commercial structures (downtown, the Pyramid area, the Medical Center, older South Memphis warehouse blocks) can run into the thousands of individuals and produce substantial guano accumulation that requires HEPA-equipped decontamination after exclusion. TWRA restricts active exclusion during the maternity period (roughly mid-May through early August) to protect non-volant pups. A licensed contractor will typically schedule work for August through April, install one-way exit devices, and seal the structure once the colony has been confirmed to have left. The federally proposed tricolored bat is documented across the Mississippi bottomland forest at Meeman-Shelby and the Wolf River corridor, so any colony in a structure adjacent to those corridors requires species verification before active exclusion.'
      },
      {
        q: 'How do I tell a cottonmouth from a watersnake at my Wolf River or Shelby Farms property?',
        a: 'Don\'t — a licensed contractor will identify the species before handling. Eastern rat snakes, Mississippi green watersnakes, diamondback watersnakes, and broad-banded watersnakes are routinely mistaken for cottonmouths in Shelby County, and non-venomous watersnakes outnumber cottonmouths in most residential calls. The Western cottonmouth is the dominant venomous snake along the Wolf River bottomland (Collierville, Germantown, Cordova greenway), the Loosahatchie corridor (Bartlett, Millington), the Nonconnah Creek system (Whitehaven, Hickory Hill, South Memphis), the Mississippi floodplain at Meeman-Shelby, and the T.O. Fuller State Park lakefront. Stay back, keep pets and children well away, and call a licensed wildlife contractor. If a bite has occurred, treat it as a medical emergency — call 911 and get to a hospital with antivenom availability. Do not attempt cut-and-suck treatments, tourniquets, or self-relocation. Copperheads are present in the wooded uplands of east Shelby and the Mississippi bluff-edge properties but are a smaller share of the snake call mix than cottonmouths.'
      },
      {
        q: 'Are coyotes a problem in East Memphis, Cordova, and the Shelby Farms area?',
        a: 'Yes — coyote sightings are now routine across every Shelby suburb, with the heaviest call density in the East Memphis subdivisions backing onto Shelby Farms Park, the Cordova subdivisions along the Wolf River Greenway, the Germantown and Collierville subdivisions along the upper Wolf, and the Whitehaven and Hickory Hill subdivisions along the Nonconnah Creek corridor. The most common reasons residents call are missing cats, daytime sightings near schools and parks, and visible den activity in stormwater easements and creek corridors. Resolutions are rarely lethal — they typically involve hazing, removing food sources (pet food left out, accessible trash, fallen fruit), and disrupting confirmed den sites. The City of Memphis and the suburban municipalities have their own animal services policies that affect when and where lethal removal is allowed inside city limits, and a licensed contractor will work within those rules and can address the food-source side of the problem at neighboring properties when the issue is community-wide.'
      },
      {
        q: 'What\'s causing the holes in my East Memphis or Germantown lawn?',
        a: 'Almost certainly nine-banded armadillos. Armadillos moved aggressively north into Shelby County beginning in the late 2000s and now generate year-round complaint volume that did not exist in this market in 2010 — concentrated on the irrigated lawns of East Memphis (Audubon Park, Chickasaw Gardens, Galloway Gardens), Germantown, Collierville, and the irrigated subdivisions of Cordova and Bartlett. Armadillos forage by scent for grubs, earthworms, and beetle larvae and tear up irrigated turf in 2-6 inch divots overnight; established yards can see thousands of square feet of damage across a single season. They do not respond to repellents — standard control is trapping (which requires TWRA NWCO certification for commercial work) and habitat modification, including reducing irrigation frequency and treating for grub populations. Distinguishing armadillo damage from skunk grub-grubbing is straightforward: armadillo divots are deeper and more cone-shaped, and tracks at burrow entrances confirm the species.'
      },
      {
        q: 'Is wildlife removal regulated in Shelby County?',
        a: 'Yes. Wildlife removal in Shelby County operates under three layers of regulation. State-level oversight comes from the Tennessee Wildlife Resources Agency (TWRA) Region I — Jackson office (West Tennessee), which administers the Nuisance Wildlife Control Operator (NWCO) certification required for commercial operators and enforces species-specific handling and disposition rules. (Note: this is a different region than Davidson and Williamson counties, which fall under TWRA Region II in Nashville.) Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons, the Mississippi flyway waterfowl), the federally listed bats and freshwater mussels in the local watersheds, and bald eagles along the Mississippi River and at Meeman-Shelby Forest. The City of Memphis maintains its own municipal codes affecting trapping, firearm discharge, and rodenticide use inside city limits, and the suburban municipalities of Bartlett, Collierville, Germantown, Arlington, Millington, and Lakeland maintain additional municipal codes that apply on top of Memphis\'s. Historic-overlay districts in Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, and the South Bluffs require coordination with the Memphis Landmarks Commission for visible structural changes during exclusion work. Memphis Animal Services handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in Shelby County?',
        a: 'Pricing varies significantly with the species, the extent of the intrusion, and how much exclusion work is needed to keep the animal out. A single squirrel or raccoon removal on a clean attic typically runs a few hundred dollars; a full bat colony exclusion with attic remediation, sanitization, and sealed entry points can run several thousand. Long-established Mexican free-tailed bat colonies in larger commercial structures (downtown, the Pyramid area, the Medical Center, older South Memphis warehouse blocks), with full guano remediation, run higher. Urban Norway rat work in the Beale Street, South Main, Cooper-Young, Overton Square, Madison Avenue, and Highland Strip food-service corridors is typically priced as an ongoing service rather than a one-visit job, with bait-station rotations, exclusion sealing, and exterior pressure-reduction work coordinated across adjacent properties. Beaver and coyote work is priced by trap-set count and visit frequency; cottonmouth and copperhead removal is typically a flat per-visit charge; armadillo trapping in East Memphis, Germantown, and Collierville is typically priced per-animal-trapped. Historic-district work in Cooper-Young, Central Gardens, Evergreen, Vollintine-Evergreen, and the South Bluffs can run higher because of the multi-entry-point profiles typical in pre-1900s housing and the coordination required with the Memphis Landmarks Commission for visible structural changes.'
      },
      {
        q: 'Are there protected species in Shelby County I should be aware of?',
        a: 'Yes. The Mississippi River and Wolf River systems support several federally listed freshwater mussels — any in-stream or bank work in those systems requires federal coordination. The alligator snapping turtle is documented in the Wolf River and the Mississippi backwaters at Meeman-Shelby and is state-listed in need of management. The federally proposed tricolored bat is documented across the Mississippi bottomland forest at Meeman-Shelby and the Wolf River corridor, and the federally endangered Indiana bat has been historically documented in West Tennessee bottomland forest — any work where Indiana bat presence is plausible requires elevated federal protocol. Bald eagles nest at increasing density along the Mississippi River and at Meeman-Shelby Forest and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by TWRA regulations during maternity season. Migratory birds (Canada geese, owls, hawks, woodpeckers, herons, the Mississippi flyway waterfowl) require federal Migratory Bird Treaty Act permits for any active take. Black bear conflict on the Mississippi side of the river and the rare dispersal sightings into Shelby are handled by TWRA rather than private operators. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];
  } else if (countyName === 'Franklin County') {
    blockA = `Franklin County sits in south-central Tennessee along the Alabama state line, where the rolling Highland Rim farmland of the Elk River valley climbs sharply onto the western Cumberland Plateau escarpment at Sewanee and Monteagle — placing the county across two of Tennessee's most ecologically distinct physiographic provinces in the span of a few miles. With a population of ${county.population.toLocaleString()} spread across the county seat of Winchester, the lakeside community at Tims Ford, the historic railroad town of Cowan at the foot of the plateau grade, the University of the South's 13,000-acre Sewanee Domain on the plateau top, and the small farm towns of Decherd, Estill Springs, Huntland, and Belvidere across the Elk River bottomland, Franklin County's wildlife removal market is shaped as much by the federally endangered gray bat caves of the plateau as by the agricultural raccoon and coyote pressure of the Highland Rim. Established in ${county.established} and named for Founding Father Benjamin Franklin, the county anchors the western edge of the South Cumberland recreation region and is the western gateway to one of the most cave-rich landscapes in the eastern United States.`;
    blockB = `${cap(county.regional_wildlife)}. Virginia opossums shelter under decks, porches, and crawl spaces across the older Winchester, Decherd, and Cowan housing stock. Striped skunks are persistent under sheds and outbuildings throughout the rural farms and the suburban-edge properties around Winchester and Estill Springs, and red and gray foxes routinely den under porches and barns across the small-farm landscape of the Elk River valley. Snake calls beyond copperheads — primarily Eastern rat snakes (frequently mistaken for venomous), garter snakes, and northern watersnakes along the Elk River and Tims Ford shoreline — concentrate in spring and fall around the wooded properties throughout the county. River otters use the Elk River corridor below Tims Ford Dam and the larger lake tributaries. ${cap(county.absent_or_rare)}.`;
    blockC = `Coverage spans all of Franklin County including ${top4cities}, plus Cowan, Huntland, Belvidere, Sherwood, Anderson, the Tims Ford Lake shoreline communities, the Sewanee Domain, and the unincorporated farms across the Elk River valley. The county's split character — the Highland Rim farmland and Tims Ford Lake basin on the western half, and the Cumberland Plateau bluff country at Sewanee, Cowan, and Lost Cove on the eastern half — means contractors here handle a regionally distinctive mix of attic exclusion, plateau-cave bat work that requires federal species verification, copperhead and timber rattlesnake removal across the bluff-edge subdivisions, beaver flooding along the Elk River and Tims Ford tributaries, and coyote-management calls across both the Winchester city edge and the small-farm livestock properties.`;
    metaTitle = `Franklin County Wildlife Removal — Winchester, Sewanee, Decherd, Cowan TN`;
    metaDescription = `Licensed wildlife removal in Franklin County, TN — Winchester, Sewanee, Decherd, Cowan, Estill Springs & Tims Ford Lake. Bats, copperheads, timber rattlesnakes, raccoons, beavers. Same-day service.`;
    heroIntro = `Serving homeowners across <strong>Winchester</strong>, <strong>Sewanee</strong>, <strong>Decherd</strong>, <strong>Cowan</strong>, <strong>Estill Springs</strong>, and the <strong>Tims Ford Lake</strong> shoreline — same-day wildlife removal, exclusion, and attic remediation by licensed Tennessee contractors.`;

    geo = { lat: 35.16, lon: -86.10 };
    sameAs = [
      'https://en.wikipedia.org/wiki/Franklin_County,_Tennessee',
    ];

    neighboringCounties = [
      { name: 'Coffee County',     slug: 'coffee-county',     anchor: 'Wildlife removal in Coffee County',     blurb: 'directly to the north, anchored by Tullahoma and Manchester' },
      { name: 'Moore County',      slug: 'moore-county',      anchor: 'Moore County wildlife services',         blurb: 'to the northwest, home of Lynchburg and the Jack Daniel Distillery' },
      { name: 'Lincoln County',    slug: 'lincoln-county',    anchor: 'Lincoln County animal removal',          blurb: 'to the west across the Elk River farmland, anchored by Fayetteville' },
      { name: 'Marion County',     slug: 'marion-county',     anchor: 'Marion County wildlife removal',         blurb: 'to the east across the Cumberland Plateau, sharing the Sewanee/Monteagle escarpment' },
      { name: 'Grundy County',     slug: 'grundy-county',     anchor: 'Grundy County wildlife services',        blurb: 'to the northeast across the South Cumberland plateau and Savage Gulf' },
    ];

    extendedBody = `
      <h2>Franklin County's Geography Shapes Its Wildlife Activity</h2>
      <p>Franklin County is one of the few counties in Tennessee that straddles two completely different physiographic provinces in the span of a few miles. The western half of the county lies on the <strong>Eastern Highland Rim</strong> — gently rolling farmland, hardwood draws, and the broad Elk River bottomland — and is dominated by <strong>Tims Ford Lake</strong>, a 10,700-acre Tennessee Valley Authority impoundment that anchors <strong>Tims Ford State Park</strong> and a long network of lakefront subdivisions. The eastern half of the county climbs onto the <strong>Cumberland Plateau</strong> at the dramatic Sewanee escarpment — a 1,000-foot sandstone-and-shale wall that runs from Cowan up through the University of the South's Sewanee Domain and on toward Monteagle in adjacent Marion County. The plateau's deeply incised coves — including <strong>Lost Cove</strong>, the <strong>Sewanee Perimeter</strong> bluffs, and <strong>Hawkins Cove</strong> — produce one of the most cave-rich landscapes in the eastern United States, and those caves are the regional center of the federally endangered gray bat population.</p>
      <p>Within or directly bordering the county sit several major public and conservation lands: <strong>Tims Ford State Park</strong> on the lake's northern shoreline, the <strong>University of the South's 13,000-acre Sewanee Domain</strong>, <strong>Franklin State Forest</strong> on the eastern plateau, the <strong>Sewanee Natural Bridge State Natural Area</strong>, and the South Cumberland recreational corridor that connects northeast into Grundy County's Savage Gulf. The Elk River below Tims Ford Dam is a state-designated tailwater trout fishery and supports a regionally important wildlife corridor. The Cumberland Plateau bluff edge — particularly in Lost Cove and along the Sewanee Perimeter — is one of the most biodiverse cliff and cave systems in the Southeast.</p>

      <h3>Waterways and Caves That Move Wildlife Through the County</h3>
      <p>The <strong>Elk River</strong> is the dominant lowland wildlife corridor, draining through Tims Ford Lake and continuing west toward Lincoln County and the Tennessee River system. Major tributaries — <strong>Boiling Fork Creek</strong> (which runs through the Cowan railroad cut), <strong>Bean's Creek</strong>, <strong>Carroll Creek</strong>, <strong>Hurricane Creek</strong>, and <strong>Crumpton Creek</strong> (Rutledge Falls) — function as wildlife travel routes connecting the plateau coves down to the Elk River bottomland. <strong>Beavers</strong> move through these tributaries and routinely flood lakefront subdivisions, TVA shoreline access points, low-lying yards, and roadway culverts across the western half of the county. The plateau caves — including the cave systems associated with the Sewanee Domain and the Lost Cove rim — host populations of federally endangered <strong>gray bats</strong>, federally proposed <strong>tricolored bats</strong>, and a regionally significant cave invertebrate fauna. Any bat work on the eastern half of the county requires species verification before active exclusion begins, and any structural or in-cave work near a documented gray bat hibernaculum or maternity site requires direct U.S. Fish & Wildlife Service coordination.</p>

      <h2>Wildlife Species Present in Franklin County</h2>
      <p>Franklin residents most frequently call about animals that have moved from these lakeshore, valley, and plateau-cave corridors into the residential edge:</p>
      <ul class="tips-list">
        <li><strong>Raccoons</strong> — the dominant attic and chimney intruder across Winchester, the Tims Ford lakefront subdivisions, Decherd, and the Sewanee residential blocks</li>
        <li><strong>Eastern gray squirrels</strong> — constant pressure across the mature oak-hickory canopy of Sewanee, the older Winchester neighborhoods, and the Cowan and Decherd railroad-era housing stock</li>
        <li><strong>Big brown bats and tricolored bats</strong> — maternity colonies in older brick housing in downtown Winchester, the historic stone and timber buildings of the Sewanee Domain, and the original 1900s-1950s farmhouse stock across the Elk River valley; tricolored bats are federally proposed for listing and are documented across the plateau coves</li>
        <li><strong>Gray bats (federally endangered)</strong> — documented in caves throughout the Cumberland Plateau coves on the eastern half of the county; any bat handling in the Sewanee, Cowan, or Lost Cove area requires species verification and federal coordination before active work begins</li>
        <li><strong>Eastern coyotes</strong> — established across both the Winchester city edge and the small-farm livestock landscape of the Elk River valley, generating regular livestock-predation calls and routine yard/pet sightings</li>
        <li><strong>Copperheads</strong> — routine encounters across the Sewanee Perimeter, the Lost Cove rim, the bluff-edge properties throughout the plateau communities, and the rocky wood-lot edges of the Highland Rim</li>
        <li><strong>Timber rattlesnakes</strong> — present at meaningful density across the Cumberland Plateau bluff and cove habitat, a notable contrast with the Nashville Basin counties to the north where timber rattlers are uncommon at residential properties</li>
        <li><strong>Beavers and river otters</strong> in the Elk River, the Tims Ford tributaries, and the smaller plateau-edge streams</li>
        <li><strong>Woodchucks (groundhogs)</strong> — burrow damage to lawns, foundation plantings, equestrian outbuildings, and the manicured turf around the Sewanee Domain residential blocks and the Tims Ford lakefront subdivisions</li>
        <li><strong>Striped skunks, red foxes, and gray foxes</strong> — denning under porches, sheds, barns, and storage buildings throughout the rural farms and the suburban-edge properties</li>
        <li><strong>Norway rats</strong> — persistent in the older commercial corridors of downtown Winchester and along the Decherd and Cowan railroad-corridor blocks</li>
        <li><strong>White-tailed deer</strong> — exceptionally high density across the Highland Rim farmland and the plateau-edge wood lots; vehicle-collision rates rank among the highest in south-central Tennessee, but deer fall under TWRA management rather than the private removal industry</li>
        <li><strong>Black bears</strong> — increasingly documented on the Cumberland Plateau across the eastern half of the county and into adjacent Marion and Grundy counties; bear conflict response is handled by TWRA rather than private operators</li>
        <li>Snakes encountered residentially are dominated by the <strong>Eastern rat snake</strong> (frequently mistaken for venomous), the <strong>northern copperhead</strong>, the <strong>timber rattlesnake</strong> on the plateau, <strong>northern watersnakes</strong> along Tims Ford and the Elk River, and common <strong>garter snakes</strong>.</li>
      </ul>

      <h2>Common Wildlife Issues That Define the Franklin County Job Mix</h2>
      <p>Several patterns in Franklin County's call volume are distinctive enough to call out:</p>

      <h3>Cave-bat work in Sewanee, Cowan, and the Lost Cove plateau</h3>
      <p>The Cumberland Plateau coves of Franklin County — including the cave systems associated with the Sewanee Domain and the Lost Cove rim — host populations of the federally endangered <strong>gray bat</strong> and the federally proposed <strong>tricolored bat</strong>. This makes Franklin County one of the most regulation-sensitive bat-work environments in middle Tennessee. Any bat exclusion in the eastern half of the county requires species verification before active work begins — a colony in a Sewanee historic stone building may be common big brown bats, but it can also be tricolored or gray bats, and the handling rules differ sharply. A licensed contractor working this area coordinates with TWRA Region II and, when federally listed species are involved, with the U.S. Fish & Wildlife Service Tennessee Field Office before any active exclusion. The lowland half of the county — Winchester, Decherd, Estill Springs, and the Tims Ford lakefront subdivisions — sees more conventional big brown bat colony work in older brick and timber housing.</p>

      <h3>Timber rattlesnake and copperhead removal across the plateau bluffs</h3>
      <p>Franklin County is one of the few middle Tennessee counties where timber rattlesnake encounters are routine rather than rare. The Cumberland Plateau bluff and cove habitat — particularly along the Sewanee Perimeter, the Lost Cove rim, and the bluff-edge properties around Sewanee and Cowan — produces the rocky, deeply forested terrain that timber rattlers use, and they share this habitat with copperheads. Encounters peak in spring (April-June) and again in early fall when daytime temperatures drive snakes to bask on warm surfaces — rock retaining walls, sandstone bluff outcrops, brick patios, mulch beds, paved walkways, and (notably) the warm asphalt of the Sewanee Perimeter Trail and the bluff-edge driveways. A licensed contractor will identify the species before handling — the Eastern rat snake is the most frequently mis-identified non-venomous species in this county and accounts for many calls that turn out to be harmless. Envenomation calls go to the regional poison control hotline and the nearest hospital with antivenom availability.</p>

      <h3>Beaver flooding along the Elk River and Tims Ford tributaries</h3>
      <p>Subdivisions along the Tims Ford Lake shoreline, the Elk River below the dam, Bean's Creek, Boiling Fork Creek, and the smaller tributaries feeding into the lake see recurring beaver-related flooding of yards, walking paths, TVA shoreline access points, and roadway culverts. Most resolutions involve some combination of trapping and the installation of dam-leveler devices to manage water levels rather than full beaver removal. Work in or directly adjacent to the Elk River main stem may require coordination with TWRA and the Tennessee Department of Environment and Conservation given the river's designated tailwater fishery status and the federally protected aquatic species in the broader system.</p>

      <h3>Coyote management in the Winchester city edge and Elk River valley farms</h3>
      <p>Coyote sightings are now routine across both the Winchester city edge and the small-farm landscape of the Elk River valley, with the heaviest call density along the Tims Ford lakefront subdivisions and the rural-edge livestock properties around Decherd, Estill Springs, and Belvidere. Most calls are driven by livestock predation on small flocks and hobby herds, missing cats, daytime sightings near schools and parks, or visible den activity along the creek corridors. Resolutions are rarely lethal — they typically involve hazing, removing food sources (pet food left out, accessible trash, fallen fruit, livestock carcasses), securing small-livestock housing with proper electric or woven-wire fencing, and disrupting confirmed den sites. A licensed contractor can also work the food-source side of the problem at neighboring properties when the issue is community-wide.</p>

      <h3>Groundhog and skunk damage across the small-farm and lakefront landscape</h3>
      <p>Woodchucks (groundhogs) burrow under outbuildings, equestrian sheds, foundation plantings, and the manicured turf of the Sewanee Domain residential blocks and the Tims Ford lakefront subdivisions. The resulting holes are an active liability on horse-property and pasture work. Striped skunks are persistent under porches, sheds, and decks throughout both the city edge and the rural farms — and skunk discharge events under occupied homes are a regionally distinctive call type that requires specialized exclusion and odor remediation rather than a simple removal. Most management involves trapping and burrow or den-site exclusion rather than relocation.</p>

      <h2>Federally Protected Species in the Franklin County Cave and River Systems</h2>
      <p>The Cumberland Plateau cave systems of Franklin County and the Elk River corridor support several federally protected species that affect any cave-adjacent or in-stream work in the county. The <strong>gray bat</strong> (federally endangered) has documented hibernacula and maternity sites in the plateau caves of Franklin County and the broader South Cumberland region — bat handling near these populations requires TWRA and U.S. Fish & Wildlife Service coordination. The <strong>Indiana bat</strong> (federally endangered) has documented populations in the South Cumberland cave systems. The <strong>tricolored bat</strong> (<em>Perimyotis subflavus</em>) is federally proposed for listing and is documented across the plateau coves. Several federally listed <strong>freshwater mussels and darters</strong> occur in the Elk River and the broader Tennessee River system that the Elk drains into. <strong>Bald eagles</strong> nest at Tims Ford Lake and along the Elk River corridor and remain protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. None of this affects most residential work — but contractors operating in Franklin County, particularly on the eastern plateau half, are required to know which species can be handled directly and which require state or federal coordination.</p>

      <h2>Local Authorities and Regulations</h2>
      <p><strong>Franklin County Animal Control</strong> handles domestic-animal complaints — stray dogs, cat colonies, bite reports — but does not respond to most nuisance wildlife calls. Raccoons, squirrels, bats, snakes, beavers, coyotes, groundhogs, skunks, and similar species are referred to private licensed wildlife control operators. State-level oversight comes from the <strong>Tennessee Wildlife Resources Agency (TWRA) Region II — Nashville office</strong>, which administers the Nuisance Wildlife Control Operator (NWCO) certification required of commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats during maternity periods, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons), the federally listed bats and aquatic species in the local cave and river systems, and bald eagles at Tims Ford Lake. The cities of Winchester, Decherd, Cowan, and Estill Springs maintain their own municipal codes affecting trapping and firearm discharge inside city limits, and the Sewanee Domain operates under University of the South land-use policy in addition to state and federal law — work on Domain property requires university coordination. Every contractor in this directory operating in Franklin County is required to hold the applicable state and federal credentials.</p>
    `;

    faqs = [
      {
        q: 'What wildlife is most common in Franklin County, Tennessee?',
        a: 'In residential calls across Franklin County, raccoons, Eastern gray squirrels, Virginia opossums, big brown bats, and woodchucks (groundhogs) make up the bulk of attic and yard intrusions. Snake calls — primarily Eastern rat snakes, northern copperheads, and (on the Cumberland Plateau half of the county) timber rattlesnakes — concentrate around the wooded properties of the Sewanee Perimeter, the Lost Cove rim, and the bluff-edge subdivisions. Coyotes are now firmly established across both the Winchester city edge and the small-farm landscape of the Elk River valley. Beavers drive most of the water-related complaints along the Tims Ford Lake shoreline and the Elk River tributaries. Cave-roosting bat work in the eastern plateau half of the county is regionally distinctive and may involve federally listed species. Larger species — white-tailed deer, black bears on the eastern plateau, and migratory waterfowl — fall under direct TWRA management rather than the private removal industry.'
      },
      {
        q: 'Are there gray bats or other federally endangered bats in Franklin County?',
        a: 'Yes. The Cumberland Plateau cave systems of Franklin County — including caves associated with the Sewanee Domain and the Lost Cove rim — have documented populations of the federally endangered gray bat, and the federally endangered Indiana bat is documented in the broader South Cumberland cave network. The federally proposed tricolored bat is documented across the plateau coves as well. This makes the eastern half of Franklin County one of the most regulation-sensitive bat-work environments in middle Tennessee. A licensed contractor working a bat colony in Sewanee, Cowan, or any plateau-edge property will verify the species before active exclusion and will coordinate with TWRA Region II and, when federally listed species are involved, with the U.S. Fish & Wildlife Service Tennessee Field Office before any work begins. Conventional big brown bat work in the lowland half of the county — Winchester, Decherd, Estill Springs, and the Tims Ford lakefront — is more straightforward.'
      },
      {
        q: 'How do I handle a copperhead or timber rattlesnake at my Sewanee or Tims Ford property?',
        a: 'Stay back, keep pets and children well away, and call a licensed wildlife contractor for identification and removal. Franklin County is one of the few middle Tennessee counties where timber rattlesnake encounters are routine rather than rare — the Cumberland Plateau bluff and cove habitat around Sewanee, Cowan, and Lost Cove produces the terrain timber rattlers use, and they share this habitat with copperheads. The Eastern rat snake is by far the most frequently mis-identified non-venomous species in this county and accounts for many calls that turn out to be harmless. A licensed contractor will identify the species before handling. If a bite has occurred, treat it as a medical emergency — call 911 and get to a hospital with antivenom availability. Do not attempt cut-and-suck treatments, tourniquets, or self-relocation.'
      },
      {
        q: 'What should I do about bats in my Winchester or Sewanee attic?',
        a: 'Don\'t try to handle a bat colony yourself. Bats in Tennessee carry rabies risk, are protected by state and federal regulations during the maternity period, and require specialized exclusion technique to remove without sealing pups inside the structure. In Franklin County the additional consideration is species — the Cumberland Plateau half of the county has documented populations of the federally endangered gray bat and the federally proposed tricolored bat, so any bat colony in a Sewanee or Cowan structure requires species verification before active exclusion. A licensed contractor will identify the species, coordinate with TWRA Region II (and U.S. Fish & Wildlife Service if federally listed species are involved), and schedule work outside the maternity period (roughly mid-May through early August) to avoid trapping non-volant pups. Long-occupied colonies often require HEPA-equipped guano remediation after exclusion is complete.'
      },
      {
        q: 'Are coyotes a problem around Winchester and the Elk River valley?',
        a: 'Yes — coyote activity is now firmly established across both the Winchester city edge and the small-farm landscape of the Elk River valley, with regular calls from the Tims Ford lakefront subdivisions and the rural-edge livestock properties around Decherd, Estill Springs, and Belvidere. The most common reasons residents call are livestock predation on small flocks and hobby herds, missing cats, daytime sightings near schools and parks, and visible den activity along the creek corridors. Resolutions are rarely lethal — they typically involve hazing, removing food sources (pet food left out, accessible trash, fallen fruit, livestock carcasses), securing small-livestock housing with proper electric or woven-wire fencing, and disrupting confirmed den sites. A licensed contractor can also work the food-source side of the problem at neighboring properties when the issue is community-wide.'
      },
      {
        q: 'Is wildlife removal regulated in Franklin County?',
        a: 'Yes. Wildlife removal in Franklin County operates under three layers of regulation. State-level oversight comes from the Tennessee Wildlife Resources Agency (TWRA) Region II, Nashville office, which administers the Nuisance Wildlife Control Operator (NWCO) certification required for commercial operators and enforces species-specific handling and disposition rules. Federal protections apply to bats, all migratory birds (Canada geese, owls, hawks, woodpeckers, herons), the federally listed gray and Indiana bats in the plateau caves, the federally listed aquatic species in the Elk River system, and bald eagles at Tims Ford Lake. The cities of Winchester, Decherd, Cowan, and Estill Springs maintain their own municipal codes affecting trapping and firearm discharge inside city limits. The Sewanee Domain operates under University of the South land-use policy in addition to state and federal law — work on Domain property requires university coordination. Franklin County Animal Control handles domestic-animal calls but does not respond to most nuisance wildlife — those calls are referred to licensed private operators. Every contractor in this directory holds the applicable state and federal credentials.'
      },
      {
        q: 'How much does wildlife removal cost in Franklin County?',
        a: 'Pricing varies significantly with the species, the extent of the intrusion, and how much exclusion work is needed to keep the animal out. A single squirrel or raccoon removal on a clean attic typically runs a few hundred dollars; a full bat colony exclusion with attic remediation, sanitization, and sealed entry points can run several thousand. Bat work on the Cumberland Plateau half of the county that requires federal species verification or coordination can run higher because of the additional permitting and timing constraints. Beaver and coyote work is priced by trap-set count and visit frequency, and copperhead or timber rattlesnake removal is typically a flat per-visit charge. Older historic-district work in downtown Winchester and on the Sewanee Domain can run higher because of the multi-entry-point profiles typical in pre-1900s housing and the coordination required with the city or the university for any visible structural changes. The most accurate way to get a number is a free phone consult with a Franklin County-based contractor — most quote at no cost over the phone once they understand the species and the property.'
      },
      {
        q: 'When is the best time to handle wildlife exclusion in Tennessee?',
        a: 'For most species in Franklin County, the best window for exclusion work is late summer through early spring — roughly August through April. Bat exclusion in particular must be scheduled outside the maternity period (roughly mid-May through early August) to avoid trapping non-volant pups inside the structure. Squirrel and raccoon exclusion is best handled outside their main denning seasons (February through April for both species in middle Tennessee), though urgent intrusions can be addressed any time of year using one-way doors that allow animals to exit but not return. Snake calls and emergency removals run year-round; copperhead and timber rattlesnake activity peaks in spring (April-June) and again in early fall. Tennessee\'s mild winters keep wildlife active twelve months a year across the Highland Rim, and the Cumberland Plateau half of the county follows a similar but slightly compressed activity window because of the higher elevation.'
      },
      {
        q: 'Are there protected species in Franklin County I should be aware of?',
        a: 'Yes. The Cumberland Plateau cave systems of Franklin County have documented populations of the federally endangered gray bat and the federally endangered Indiana bat, and the federally proposed tricolored bat is documented across the plateau coves — any bat handling on the eastern plateau half of the county requires species verification and may require federal coordination. The Elk River and its tributaries support several federally protected aquatic species including listed freshwater mussels and darters. Bald eagles nest at Tims Ford Lake and along the Elk River corridor and are protected under the Bald and Golden Eagle Protection Act and the Migratory Bird Treaty Act. All bats are protected by TWRA regulations during maternity season. Migratory birds (Canada geese, owls, hawks, woodpeckers, herons) require federal Migratory Bird Treaty Act permits for any active take. Black bear conflict on the eastern plateau is handled by TWRA rather than private operators. Licensed contractors are required to know which species can be handled directly and which require specific federal or state permitting.'
      }
    ];
  }

  const blockD = `Wildlife intrusion in ${countyName} follows Tennessee's main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
  const blockE = `All commercial wildlife removal in Tennessee is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. Every contractor in our network holds the applicable TWRA certification and operates within ${s.agency_short} guidelines on species-specific handling and relocation.`;

  return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription, heroIntro, extendedBody, faqs, neighboringCounties, geo, sameAs, testimonials, lastUpdated, contractor };
}

// ---- Generic builder (national expansion states) ----
// Composes county content from the rich counties.json fields for states
// without a bespoke per-county builder. Phrasing rotates deterministically
// by county so same-state county pages don't read as one template, and the
// substance comes from each county's own data (features, habitat, wildlife).
function genericStateContent(stateName, stateAbbr, credentialLine) {
  return function (countyName, county, s) {
    const seed = [...countyName].reduce((a, c) => a + c.charCodeAt(0), 0);
    const pick = arr => arr[seed % arr.length];
    const cities = county.largest_cities;
    const top3 = cities.slice(0, 3).join(', ');
    const top4 = cities.slice(0, 4).join(', ');
    const features = county.natural_features.join(', ');
    const animals = county.common_wildlife.slice(0, 5).join(', ');
    const shortCounty = countyName.replace(/ County$/, '');

    const blockA = pick([
      `${countyName} is home to ${county.population.toLocaleString()} people, with ${county.county_seat} as its county seat. Established in ${county.established}, it covers ${county.region}. The landscape is defined by ${features} — the backdrop for most of the wildlife pressure homeowners here deal with.`,
      `With a population of ${county.population.toLocaleString()}, ${countyName} covers ${county.region}, anchored by ${county.county_seat} (the county seat, established ${county.established}). ${cap(features)} shape the county's habitat and the animal problems that come with it.`,
      `${county.county_seat} is the county seat of ${countyName}, a county of ${county.population.toLocaleString()} people spread across ${county.region}. The county dates to ${county.established}, and its defining natural features — ${features} — drive the local wildlife mix.`,
    ]);
    const blockB = pick([
      `The ${county.habitat_type} of ${countyName} supports steady pressure from ${animals}. ${cap(county.regional_wildlife)}. ${cap(county.absent_or_rare)}.`,
      `Homes here sit in ${county.habitat_type}, and the calls we run most in ${shortCounty} County involve ${animals}. ${cap(county.regional_wildlife)}. ${cap(county.absent_or_rare)}.`,
    ]);
    const blockC = pick([
      `We cover all of ${countyName} — ${top4} and the communities in between. Call us and a local operator handles the job; nothing is handed off to a crew from out of the area.`,
      `Our coverage runs across ${countyName}, including ${top4} and the smaller towns around them. Wherever in the county you are, one call reaches the crew that does the work.`,
    ]);
    const blockD = `Wildlife intrusion in ${countyName} follows ${stateName}'s main pressure windows: ${s.peak_intrusion_season}. ${s.climate_factor}.`;
    const blockE = `All commercial wildlife removal in ${stateName} is regulated by the <strong>${s.agency}</strong>. ${s.permit_note}. ${credentialLine}`;
    const metaTitle = `Wildlife Removal in ${countyName}, ${stateAbbr} — ${cities[0]}, ${cities[1]} & ${cities[2]}`;
    const metaDescription = `Wildlife removal in ${countyName}, ${stateAbbr}: ${county.common_wildlife.slice(0, 4).join(', ')} — humane removal, exclusion and cleanup in ${top3}. Call (844) 544-3498.`;

    return { blockA, blockB, blockC, blockD, blockE, metaTitle, metaDescription };
  };
}

const maineContent = genericStateContent('Maine', 'ME',
  'Every operator we send is an MDIFW-certified Animal Damage Control agent — Maine\u2019s certification for nuisance wildlife work — and holds a valid Maine trapping license.');
const massachusettsContent = genericStateContent('Massachusetts', 'MA',
  'Every operator we send is a MassWildlife-licensed Problem Animal Control (PAC) agent — the license Massachusetts requires for nuisance wildlife work done for hire.');
const newJerseyContent = genericStateContent('New Jersey', 'NJ',
  "Our operators work as the property owner's designated agent under the New Jersey Fish & Wildlife Game Code and hold Division depredation permits where a species requires one.");
const newYorkContent = genericStateContent('New York', 'NY',
  "Every operator we send is a DEC-licensed Nuisance Wildlife Control Operator (NWCO).");
const pennsylvaniaContent = genericStateContent('Pennsylvania', 'PA',
  "Every operator we send holds a Pennsylvania Game Commission nuisance wildlife control operator permit.");
const marylandContent = genericStateContent('Maryland', 'MD',
  "Every operator we send is a Maryland DNR-licensed Wildlife Damage Control Operator.");
const virginiaContent = genericStateContent('Virginia', 'VA',
  "Every operator we send holds a Commercial Nuisance Animal Permit (CNAP) issued by the Virginia Department of Wildlife Resources.");
const westVirginiaContent = genericStateContent('West Virginia', 'WV',
  "Every operator we send is a WVDNR-licensed Wildlife Damage Control Agent (WDCA).");
const northCarolinaContent = genericStateContent('North Carolina', 'NC',
  "Every operator we send is a licensed Wildlife Control Agent (WCA) licensed by the NC Wildlife Resources Commission.");
const southCarolinaContent = genericStateContent('South Carolina', 'SC',
  "Our operators are listed with SCDNR and work under department depredation permits where the job requires one.");
const floridaContent = genericStateContent('Florida', 'FL',
  "Work is done under FWC Rule 68A-9.010 with the property owner’s authorization — Florida issues no nuisance-trapper license.");

// ---- main dispatcher ----
const { heroIntroFor } = require('./countyHeroIntros');

function getCountyContent(stateName, countyName) {
  const stateData = stateRegistry[stateName];
  if (!stateData) return null;

  const county = stateData.counties[countyName];
  if (!county) return null;

  const s = stateData.state;
  let out = null;

  if (stateName === 'Delaware')      out = delawareContent(countyName, county, s);
  else if (stateName === 'Connecticut')   out = connecticutContent(countyName, county, s);
  else if (stateName === 'New Hampshire') out = newHampshireContent(countyName, county, s);
  else if (stateName === 'Vermont')       out = vermontContent(countyName, county, s);
  else if (stateName === 'Rhode Island')  out = rhodeIslandContent(countyName, county, s);
  else if (stateName === 'Georgia')       out = georgiaContent(countyName, county, s);
  else if (stateName === 'Tennessee')     out = tennesseeContent(countyName, county, s);
  else if (stateName === 'Maine')         out = maineContent(countyName, county, s);
  else if (stateName === 'Massachusetts') out = massachusettsContent(countyName, county, s);
  else if (stateName === 'New Jersey')     out = newJerseyContent(countyName, county, s);
  else if (stateName === 'New York')       out = newYorkContent(countyName, county, s);
  else if (stateName === 'Pennsylvania')   out = pennsylvaniaContent(countyName, county, s);
  else if (stateName === 'Maryland')       out = marylandContent(countyName, county, s);
  else if (stateName === 'Virginia')       out = virginiaContent(countyName, county, s);
  else if (stateName === 'West Virginia')  out = westVirginiaContent(countyName, county, s);
  else if (stateName === 'North Carolina') out = northCarolinaContent(countyName, county, s);
  else if (stateName === 'South Carolina') out = southCarolinaContent(countyName, county, s);
  else if (stateName === 'Florida')        out = floridaContent(countyName, county, s);

  // Authored per-county hero intros (data/countyHeroIntros.js) fill the gap
  // where a builder wrote none — the city hub's lede otherwise falls back to
  // one identical sentence site-wide. A builder's own heroIntro always wins.
  if (out && !out.heroIntro) {
    const authored = heroIntroFor(stateName, countyName);
    if (authored) out.heroIntro = authored;
  }
  // Interim composed intro for counties still awaiting authored copy:
  // assembled from the county's OWN researched fields (natural features,
  // largest cities, species mix, state intrusion season) across four
  // different structures, rotated by county — never one shared sentence.
  if (out && !out.heroIntro) {
    out.heroIntro = composedHeroIntro(stateName, countyName, county, s);
  }
  return out;
}

// Four structures, rotated deterministically by county name. Every content
// slot is the county's own data; no slot is shared boilerplate beyond the
// service close, which itself varies by structure.
function composedHeroIntro(stateName, countyName, county, s) {
  const cities = county.largest_cities || [];
  // Only place-like feature names are safe in the sentence slots below;
  // a few counties store a full clause as their first "feature".
  const placeLike = f => typeof f === 'string' && f.split(/\s+/).length <= 6 && !/\b(is|are|was|were|has|have|runs|flows)\b/i.test(f);
  const feats = (county.natural_features || []).filter(placeLike);
  const wild = county.common_wildlife || [];
  const cap1 = wild.length ? wild[0].charAt(0).toUpperCase() + wild[0].slice(1) : 'Wildlife';
  // Stored species names are already mid-sentence-ready (proper adjectives
  // like Norway / Eastern keep their capitals in the data).
  const wildLow = wild;
  const seat = county.county_seat;
  // Season clause: first segment, cut at the "for …" / " during …" detail so
  // what remains is a clean window like "February through April".
  let seasonWin = (s.peak_intrusion_season || '').split(',')[0].trim();
  seasonWin = seasonWin.split(/\s+for\s+|\s+during\s+/)[0].trim();
  const seed = [...countyName].reduce((a, c) => a + c.charCodeAt(0), 0);
  const v = seed % 4;
  if (v === 0 && feats.length >= 2 && cities.length >= 3 && wild.length >= 3) {
    return `${feats[0]} and ${feats[1]} keep ${countyName} stocked with wildlife — and ${cities[0]}, ${cities[1]}, and ${cities[2]} sit right in the middle of it. ${cap1}, ${wildLow[1]}, and ${wildLow[2]} are the calls we run most. We get them out humanely, seal how they got in, and clean up what they left behind.`;
  }
  if (v === 1 && seasonWin && wild.length >= 2) {
    return `The busy season in ${countyName} runs ${seasonWin} — but with ${wildLow[0]} and ${wildLow[1]} active in every season, ${seat}-area homes never really get a month off. When something moves into the attic, chimney, or crawlspace, we remove it, seal the entries in steel, and sanitize the space it fouled.`;
  }
  if (v === 2 && feats.length >= 2 && cities.length >= 3 && wild.length >= 3) {
    return `From ${seat} out to ${cities[1]} and ${cities[2]}, ${countyName} homes sit between ${feats[0]} and ${feats[1]} — prime habitat for ${wildLow[0]}, ${wildLow[1]}, and ${wildLow[2]}. One call and a licensed local operator handles the removal, the sealing, and the cleanup.`;
  }
  if (wild.length >= 2) {
    const shortFeat = feats.find(f => f.split(/\s+/).length <= 3);
    const drawn = shortFeat
      ? `both drawn in by the ${shortFeat} side of the county`
      : `the two animals ${seat}-area homeowners call us about most`;
    return `Scratching overhead, droppings in the attic, a burrow under the shed — in ${countyName} those usually mean ${wildLow[0]} or ${wildLow[1]}, ${drawn}. We confirm the animal first, remove it humanely, then seal the house so the next one can't follow.`;
  }
  return `${cap1} lead the wildlife calls in ${countyName}, where ${seat} is the county seat and ${cities.slice(0, 3).join(', ')} anchor the population. We remove the animals humanely, seal the entries they used, and clean up behind them — licensed, insured, and available 24/7.`;
}

module.exports = { getCountyContent };
