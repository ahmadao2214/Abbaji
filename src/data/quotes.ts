// Direct quotations from each source, in their exact printed form.
// Spelling, punctuation and capitals are the source's own, typos included.
// Straight quotes here are turned into typographic quotes when the page renders.
// Full working log, with reading notes: research/2026-12-05-direct-references/quotes.md

export interface Quote {
  /** Page, column or place in the source. */
  where: string;
  /** What the passage is, in a few words. */
  context?: string;
  paragraphs: string[];
  /** True when the words are his own, not the author's. */
  ownWords?: boolean;
  note?: string;
}

export interface SourceQuotes {
  /** How the passages were read. */
  read: string;
  quotes: Quote[];
}

const SCAN = 'Read by eye from the page images.';
const OCR = 'Copied from the machine-read text of the scan. The name is legible; check the page image before quoting elsewhere.';

export const quotesBySource: Record<string, SourceQuotes> = {
  'cl-1947': {
    read: OCR,
    quotes: [
      {
        where: 'XV. Kashmir Education, Class III',
        context: 'The last entry before "Category 1.—Inspector Technical Education"',
        paragraphs: ['34. Abdul Aziz Butt'],
      },
    ],
  },
  'cl-127': {
    read: OCR,
    quotes: [
      {
        where: 'Section XV, Kashmir Education, Class III',
        context: 'The grade "… and Head Masters (200-15-350)"',
        paragraphs: ['19. Abdul Aziz Butt | 26-7-1916 | • | 23-2-1998 | 17-12-2001 | 19-1-2009'],
        note: 'The columns are: date of birth; date of entry into Government service; date of promotion to present grade; date of promotion to present pay. The dates are in the Bikrami calendar, except the birth date.',
      },
    ],
  },
  'cl-128': {
    read: OCR,
    quotes: [
      {
        where: 'Section XV, Kashmir Education, Class III',
        paragraphs: ['17. Abdul Aziz Butt'],
        note: 'The dates the machine text puts on this line belong to a neighbouring entry, so only the name is given.',
      },
    ],
  },
  'cl-129': {
    read: OCR,
    quotes: [
      {
        where: 'Section XV, Kashmir Education, Class III',
        paragraphs: ['15. Abdul Aziz Butt | 26-7-1916 | 23-2-1998 | 17-12-2001'],
      },
    ],
  },
  'cabe-1971': {
    read: OCR,
    quotes: [
      {
        where: 'Minutes of the discussion of the Committee on Examinations with important persons connected with education in Srinagar',
        context: '"The Committee met the following persons at 8 P.M. on 27th August, 1970:"',
        paragraphs: [
          '1. Shri Ghulam Mohi-ud-Din, Education Secretary',
          '2. Shri Ghulam Rasool Azad, Director of Education',
          "3. Mrs. S. Z. Ahmed, Joint Director, Women's Education",
          '4. Shri Abdul Aziz, Registrar, Kashmir University',
        ],
      },
    ],
  },
  'calendar-2010': {
    read: SCAN,
    quotes: [
      {
        where: 'p. xix, under "Registrars"',
        paragraphs: [
          '1. Mr. G.A. Ashai 1948 - Aug 1953',
          '2. Kh. Ghulam Mohammad 1953 - May1962',
          '3. Prof. A.S. Dhar May1962 - Sept1962',
          '4. Prof. Abdul Aziz Sept1962 - 1971',
          '5. Prof. M.A. Chishti 1971 - 1975',
        ],
      },
    ],
  },
  'ku-1975': {
    read: OCR,
    quotes: [
      {
        where: 'Sixth Annual Report, 1975–76',
        context: 'Representatives of the constituent and affiliated colleges',
        paragraphs: ["ii) Prof. Abdul Aziz, Principal, M. E. T. Teachers' College, Sopore"],
      },
      {
        where: 'The following year, members from January 8, 1977',
        context: '"4. Six Principals from the Constituent and Affiliated Colleges"',
        paragraphs: ["i) Shri Abdul Aziz, Principal. M. E. T. Teachers' College, Sopore."],
      },
    ],
  },
  bhadarwah: {
    read: 'The biography, pp. 774–775, and p. 819 were read by eye from the page images. The other passages are copied from the machine-read text; their page numbers are worked out from the running heads and may be a page out.',
    quotes: [
      {
        where: 'pp. 774–775',
        context: 'The biography, "Professor Abdul Aziz Bhat"',
        paragraphs: [
          "Professor Abdul Aziz Bhat was born in the renowned Bhat family of village Kilhotran Tehsil Bhalesa, to Khwaja Sulla Bhat on 26th July 1916 AD. He was a classmate of Ghulam Rasool Azad since childhood until the 10th Class. Then he passed his BA from Prince of Wales College Jammu in 1938 AD, where he was adequately groomed by his teachers. Despite many unfavorable circumstances that his family faced, in his own words, 'Allah miraculously bestowed him with the chances to complete his MA Arabic and LLB course from Aligarh Muslim University'. Upon the suggestion of Ghulam-al-Syedain, he passed the exam of B.T. (Bachelor's in Teaching) in high grades. He also cleared Munshi Fazil exam in First Class. After excelling in high grades throughout his academic career, he got appointed as the Second-Teacher in Kishtwar High School in the year 1941 AD. Within a few months, he was promoted as the District Inspector of Schools at the same place. He later excellently served at many high positions in the Education Department. He also served as the Lecturer and Headmaster at Mirpur and Jammu respectively. During the 1947 AD riots, he along with his wife Syeda Ji and daughter was also a part of the caravan of refugees who were to be taken to Pakistan from Jammu but were killed by some extremists on 5th and 6th November 1947 AD at some distance from Jammu. Although his daughter fell prey to the bullets of rioters, the couple escaped the mass massacre miraculously. Aziz Sahib writes in his own words, \"Many of my family members including children were killed at the hands of marauders during the communal riots of Jammu. Material assets worth lakhs of rupees were also plundered.\" He served as the District Inspector of Schools in Anantnag. Later, he also completed a one-year Training Course in England along with Ghulam Rasool Azad Sahib and others in 1956 AD. He was appointed as the Principal of Bhadarwah Degree College the same year. He was later also appointed as the Deputy Director of Education Department Kashmir. After it, he graciously served the chair of Registrar Jammu and Kashmir University from 1962-1969 AD. After the branching out of Jammu University, he continued serving as a Registrar for Kashmir University. He retired from Government services in the year 1974 AD. After the formation of College of Education at Sopore by Muslim Education Trust, he dedicatedly worked as the Principal of this college for the next five years. In the year 1986 AD, he laid the foundation of College of Education in Model Institute of Education Jammu and was appointed as the Advisor of the Director of the College Mr Arvin Gupta. He has also authored many books.",
          'Professor Abdul Aziz Bhat adhered to the principles of honesty, truthfulness, self-reliance, universality, and humanity throughout his life. He was a very sincere and sober man, full of integrity and passion to work for his society. He is highly respected in all social circles because of his principles. A few years ago, his wife Syeda Ji passed away from this temporal world after a brief spell of illness.',
        ],
        note: 'Two passages are his own words, as the author quotes them: the sentence beginning "Allah miraculously" and the one beginning "Many of my family members". The father\'s name printed here is not the one the family remembers.',
      },
      {
        where: 'About pp. 105–109',
        context: 'People of the region',
        paragraphs: [
          'This region has given birth to some noted personalities like Professor Umar-ul-Din Malik, Ghulam Rasool Azad, Khawaja Abdul Aziz Bhat, Kotwal Dina Nath Bhal, Khawaja Ghulam Nabi Azad and Professor Sultan Muhammad Khan who have held high positions in the State Administration.',
        ],
      },
      {
        where: 'About pp. 115–119',
        context: 'The first boys from Bhalesa at the Bhadarwah school',
        paragraphs: [
          'The first group from Bhalesa that took admission in Bhadarwah School includes the following persons: 1; Malik Umar-ul-Din 2: Professor Abdul Aziz Bhat 3: Ghulam Rasool Azad 4: Sultan Muhammad Khan 5: Kotwal Dina Nath Bhaal 6: Chowdary Noor Muhammad (M.LL.C.).',
        ],
      },
      {
        where: 'About pp. 466–468',
        context: 'A reception for Ghulam Nabi Azad at Jammu, 8 February 2006',
        paragraphs: [
          'During the function, Professor Abdul Aziz Bhat, Shri Dina Nath Kotwal, Shri Swami Raj Sharma, Mr. Muhammad Sharif Niaz, Professor Muhammad Ayoub Sheikh, Professor Jaya Lal Kotwal etc, representing the people of Bhadarwah, Bhalesa, Thathri and Kishtwar etc, congratulated Azad Sahib […]',
        ],
      },
      {
        where: 'About pp. 622–623',
        context: 'Writers of Urdu prose',
        paragraphs: [
          'Among these devoted fore-runners of Urdu prose whose sincere and valuable services can never be forgotten include Khwaja Ghulam Rasool Azad, Master Abdul Gaffar Kichloo, Professor Muhammad Asadullah Wani, Professor Shuhab Inayat Malik, Professor Abdul Aziz Bhat, Professor Sultan Muhammad Khan, […]',
        ],
      },
      {
        where: 'About pp. 626–628',
        context: 'Contributors to the Kalguni and Bhalesa magazines',
        paragraphs: [
          'Among the contributors, Jenab Ghulam Rasool Azad former Director Education Jammu and Kashmir, Jenab Abdul Aziz Bhat former Registrar Jammu and Kashmir University, Jenab Sultan Muhammad Khan, Munshi Ram Chandra Parihar, Rasa Javedani, Muhammad Sharif Mattoo, students, employees, and some other local writers are worth mentioning.',
        ],
      },
      {
        where: 'About pp. 670–671',
        context: 'Scholars of Persian',
        paragraphs: [
          'The other Persian experts of this place include Jenab Abdul Aziz Butt former Registrar Jammu and Kashmir University, who is also the first M.A. of this place;',
        ],
      },
      {
        where: 'About p. 784',
        context: 'From the life of a teacher at Chensar',
        paragraphs: [
          'After clearing his 10th class examinations from Punjab University Lahore along with Khwaja Ghulam Rasool Azad and Khwaja Abdul Aziz Bhat, he helped educate scores of local children […]',
        ],
      },
      {
        where: 'p. 819',
        context: 'From the life of Ghulam Rasool Bhat Chowgani',
        paragraphs: [
          'Jenab Ghulam Rasool Azad Sahib, former Director Education, and Khwaja Abdul Aziz Bhat, former Registrar would always get impressed by his flawless services.',
        ],
      },
      {
        where: 'About pp. 831–832',
        context: 'The list headed "University and College Lecturers"',
        paragraphs: ['Professor Umar-ud-din Malik', 'Professor Abdul Aziz Bhat'],
      },
    ],
  },
  khalid: {
    read: 'Read by eye from the page images, except the acknowledgements, which are copied from the machine-read text.',
    quotes: [
      {
        where: 'pp. 115–118',
        context: 'His account of November 1947, from the author’s interview with him in December 2011',
        ownWords: true,
        paragraphs: [
          'I was Head Master of Hari Singh High School where I had been posted in 1946 following my transfer from Mirpur. The situation in Jammu was palpable. There was tension and scare in the atmosphere and Muslims were afraid of venturing out of their homes. There had been incidents of killing of Muslims outside Jammu city and many people who had survived these attacks had poured into the city. One morning at our Talab Khateeka home, when we woke up there was this word making the rounds that Muslims of Jammu city have been asked to assemble in the Police Lines so that they could be shifted to some safe place. Announcement to this effect was being made by the Government.',
          "Some people who ventured out to know what was being announced were not allowed to return. We were about to have our morning tea when one of the persons somehow managed to return and asked us to pack up immediately and proceed to the Police Lines. In panic, we collected few things and left for the Police Lines where a large number of Muslims - men , women and children, young and old- had collected, unaware of where they were being taken to. When this question was asked to those who were collecting people they replied that it was unsafe for you to remain in the city and you are being escorted to a safe place. They did not identify this 'safe place' but it was understood that they were talking about Sialkot. People were huddled in vehicles. While the older people and women got accommodated inside the Lorries the young climbed the roof tops of vehicles.",
          "On the second day, when our turn to leave the Police Lines came, I had my wife and two little daughters, aged two and a half years and six months respectively,, with me. Due to my wife's efforts, we got some space inside the vehicle. Soon after the lorry crossed the Tawi Bridge, it was turned to the left on the Samba road instead of proceeding straight to Sialkot. Those who were familiar with the route to Sialkot asked they were being driven towards Samba. There was a hue and cry in the vehicle. Those who were shepherding us said there was some problem on that side and so this route was being taken to transport us to safety. When the vehicles covered some distance, there were gangs of armed people waiting on the road. They stopped the Lorries and asked passengers to come down. We heard gunshots and were gripped by panic.",
          "Those who were travelling on rooftops of the vehicles jumped down and ran for safety. The armed gangs were shooting them down. Women were dispossessed of jewellery. I had my eldest daughter, Masooda, in my lap while my wife was holding the infant. As I came out of the lorry, somebody shouted 'fire'. Mayhem followed in which people were falling dead or running for the cover. I have no idea as to how many people were killed but killed there were scores of them. I remember Prof. Umar Din, who taught Persian at the Prince of Wales College, Jammu, as one among the martyrs.",
          'A bullet hit me in the hand. Holding Masooda close to my chest, I observed blood dropping on my clothes but had no idea about what had actually happened. I was looking for my wife. There was a canal in which traumatised women had taken shelter. My wife was one among them. On seeing me, she came out of the canal. Suddenly, she noticed that Masooda was motionless, soaked in blood, and her viscera had spilled out. The innocent little girl had been martyred. The bullet, severing my left hand thumb, had pierced her body and the poor child, without a moan or cry, had died in my lap. Holding my daughter to my chest and myself dying with pain, I had been walking towards the canal unaware that I was actually carrying the corpse of Masooda. This was literally a qayamat on us. There was no burial of the corpses. We slipped little Masooda into the waters of the canal. That was how my eldest child got her funeral.',
          'As we were helplessly waiting for our turn to be killed, some army personnel appeared on the scene and had the firing by the rioters stopped. The survivors were told to board the blood stained vehicles. Some men washed blood marks on these vehicles. We also boarded a lorry and were informed that we will be taken back to the city. The evening had set in. After the vehicle crossed the Tawi Bridge we were told that the injured would be taken to the hospital but minutes later they informed us that there was no space in the hospital and the vehicle again turned back. We were then taken to an open field near Gandhi Nagar where survivors of similar attacks were assembled. In the dead of the night, at about 2 a.m., we were dumped there. For about five to six days we were in that camp knowing nothing about what was in store for us. There were many other people who had met with similar tragedy a day earlier when the first convoy of the Muslims was driven out of the city with the promise of taking them to Pakistan. Our caravan that left the Jammu Police Lines on the second day had no inkling of what had befallen on them a day earlier.',
          'One day during our stay at the camp, some government officials came there and told that they had to get gazetted officers out of here. Since I was also a gazetted officer I was asked to board a vehicle. I insisted that my wife be also allowed to leave with me but they refused. However, as I declined to leave without her, she was also allowed to accompany me. I was taken to the army hospital at Satwari where I met an injured soldier Naseeb Singh who was my class fellow at Bhaderwah. He facilitated dressing of my wound and return of my wife to her parental house at Talab Khateeka. Then I was taken to Government Hospital for treatment where one of my acquaintances, Dr. Janki Nath, nursed my wound for few days. From here, I shifted to the house of my in-laws.',
          'Asking Muslims to assemble in the Police Lines for taking them to a safe place was a ploy. The Hindu rioters were afraid of invading the Muslim congested area of the city. There were some brave young Muslim boys whose presence in the area would deter attackers from taking such a step. It is very likely that rioters in league with members of the State Administration worked out and implemented this plan of massacre of the Muslims of Jammu city."',
        ],
        note: 'The closing quotation mark is printed without an opening one.',
      },
      {
        where: 'pp. 114–115',
        context: 'The biography, "Professor Abdul Aziz Bhat"',
        paragraphs: [
          'Professor Abdul Aziz Bhat came from a remote hilly village Kalhotran in Bhalessa tehsil of Doda district in the Jammu Province where he was born on 26 July 1916. A survivor of the 1947 massacres, he was one among the first Muslims of his area to pursue higher education despite a modest family background. He did his graduation from the Prince of Wales College, Jammu and M.A. L.L.B. from Aligarh Muslim University. He also did a year-long training course in England during mid-fifties. Kashmir was his second home where he spent many years working in the education department on different assignments including as the Registrar of, first, the Jammu & Kashmir University between 1962 and 1969 and later, Kashmir University.',
          'Bhat also served as Secretary, Jammu & Kashmir Board of School Education, Principal, S. P. College and Inspector of Schools. After his retirement from Government service in 1974, he joined the Muslim Educational Trust, Sopore as Principal, and held the position till 1981. One of his earliest postings was as Lecturer at Intermediate College, Mirpur where among the students was Krishan Dev Sethi, a living chronicle of the post-1947 tumultuous history of Jammu & Kashmir. Honest, truthful, upright and a spirited social worker, Prof. Bhat passed away on 7 August 2016, twelve days after he had completed 100 years of his life.',
        ],
      },
      {
        where: 'pp. 88–89',
        context: 'The author’s account of the second convoy',
        paragraphs: [
          'Among the ill fated passengers on the second day, besides Salahrias, was Abdul Aziz Bhat, Head Master of Hari Singh High School and later Registrar of Jammu & Kashmir University, his young wife and two little daughters aged two and a half years and six months. […]',
          "There was no burial of the dead. The corpses lay scattered all over the area. Broken with pain and grief, Bhat slipped little Masooda's body into the canal to give her funeral in water. There was no count of the dead. Bhat recalls having seen among the slain Professor Umar Din of the Prince of Wales College.",
        ],
      },
      {
        where: 'p. 80',
        context: 'From a letter home by Prof. Malik Umar Din, autumn 1947',
        paragraphs: [
          'I stay with Attauallah in his rundown house and eat in a hotel. But for last five days, I am staying with Aziz Sahib at his Peer Mitha residence. I also eat with his family. Time passes quite trouble-free these days. I go to College daily after breakfast and return at 2 p.m. Aziz Sahab returns from school at 4 p.m. By then, his wife Sayeeda keeps tea ready. We take it together. We eat rice and meat in dinner. Then, I go out with stick to listen radio. I return around 10 p.m. This is my daily routine.',
        ],
      },
      {
        where: 'pp. 83–84',
        context: 'From Umar Din’s last letter, dated 18 Asuj 2004 Bikrami, 4 October 1947',
        paragraphs: [
          "I and Aziz Sahab's family have abandoned Peer Mitha house for safety. For now, we live with Malik Ghulam. Doda's Attauallah is also with us. Aziz Sahib's both daughters remain unwell. Even today, his son didn't make it to school.",
          'I and Aziz sahib were thinking of hiring a lorry.',
        ],
      },
      {
        where: 'Acknowledgements',
        paragraphs: [
          'In completing this work, I owe my sincere thanks to people who shared eyewitness account of violence in Jammu. They include Ved Bhasin, Krishan Dev Sethi, Balraj Puri, Prof. Abdul Aziz Bhat, Advocate Shabir Ahmad Salahria, […] Their narration has added authenticity to the text. Sadly, Ved Bhasin, Balraj Puri, Prof. Abdul Aziz Bhat and Shabir Ahmad Salahria are no more with us.',
        ],
      },
    ],
  },
  bhalessa: {
    read: 'Copied from the machine-read text of a typeset original, which is reliable. Run-together words such as "KilhotranBhalessa" are in the book.',
    quotes: [
      {
        where: 'pp. 31–32',
        context: 'His entry',
        paragraphs: [
          'Other tycoons who worked immensely for cohesive social order were Professor Abdul Aziz Batt. M.A, B.T, L.L.B, H.P., E.E.T&P (London) born on July 26, 1916 was one of the senior most educationist of J&K State and he has enjoyed high positions during his professional career. He has 65 years of teaching and administrative experience at the School, College and University Level. He served Registrar of the then Jammu and Kashmir University. Hailing from KilhotranBhalessa (Doda) he has proved to be a torch bearer of this area. He was the witness of many political upheavals in the state during partition and become prey of it.',
        ],
        note: 'The rest of the entry repeats, word for word, the Kashmir Life obituary and Khalid Bashir Ahmad, p. 115, and is quoted under those sources.',
      },
      {
        where: 'p. 32',
        context: 'Under a photograph captioned "Picture Showing Famous Teachers of Bhalessa Doda"',
        paragraphs: [
          'Ever-smiling, soft spoken, meticulously dressed and a gentleman to the core, prominent educationist Professor Abdul Aziz Bhat is no more. We have an academic par excellence.',
        ],
        note: 'The first sentence repeats a KNS notice of 7 April 2017 about a "Master Abdul Aziz Bhat". Whether that notice is about him is not settled.',
      },
      {
        where: 'p. 29',
        context: 'Those who did most for Bhalessa',
        paragraphs: [
          'I mention the names of those who contributed immensely for the popularization of Bhalessa"s social, cultural and developmental convas were, Hari saran Jaildar, Master Anoroud Singh Munshi Mohd. Anwer, Abdul Aziz Batt Former Registrar, Abdul Aziz Batt of Kilhotran, Munshi Ram Chand Parihar, Gahulam Nabi Rather, Habib ullah Malik, Abdul Aziz Batt and Talib Bhalessi.',
        ],
      },
      {
        where: 'Foreword, by Ghulam Murtaza Malik (Alig)',
        paragraphs: [
          'especially Prof. Umar Din, Ghulam Rasool azad, Munshi.Muhammad Anwar, Muhammad Sharif Niaz, Ghulam Nabi Azad, Abdul Aziz Butt, etc the scholarly and political services have also been mentioned by the author.',
        ],
      },
    ],
  },
  'kashmir-life': {
    read: 'Copied from the web page on 5 December 2026.',
    quotes: [
      {
        where: 'The article',
        paragraphs: [
          'Ab Aziz, a witness to carnage of Muslims of Jammu in 1947, is no more. He was 98 and breathed his last in Jammu on Sunday.',
          'He was born at Kilhotran village in Gondu Tehsil near Thatri ahead of Doda on Kishtwar road.',
          'He was witness to massacre of Muslims in Jammu in 1947 and had lost his daughter to communal killers in which his hand was also damaged.',
          'A known philanthropist, Aziz lived in Gogjibagh area in Srinagar where he served as principal of MP School in 1956, 57 and later worked as principal SP College. A dedicated and honest teacher, he rose to become registrar of University of Kashmir, a top job he relinquished in 1966.',
          'His father died in 1960 and mother four years later. He had three brothers: Nizam ud Din, Gh Qadir Bhat.',
          'He is survived by three sons and three daughters. His son, Javid Ahmad, is first Muslim commercial pilot of Kashmir. Another son, Altaf Ahmad, retired as executive engineer and third son is a doctor.',
          '(This information was provided by Jalal Ud Din Shah, who is CEO Geo Concerns-an educational consultancy based in Srinagar.)',
        ],
        note: 'One paragraph of general background on 1947 is left out. The age of 98 and the year 1966 disagree with the other sources.',
      },
    ],
  },
  'greater-kashmir': {
    read: 'Copied from the web page on 5 December 2026.',
    quotes: [
      {
        where: 'The column',
        paragraphs: [
          'Professor Abdul Aziz served as the Registrar & Controller of the Jammu & Kashmir University, he was a great administrator.',
        ],
      },
    ],
  },
};

/** Turn straight quotes into typographic ones. */
export function smartQuotes(text: string): string {
  return text
    .replace(/(^|[\s(\[—-])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(\[—-])'/g, '$1‘')
    .replace(/'/g, '’');
}
