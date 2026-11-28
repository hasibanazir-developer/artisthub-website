/**
 * ArtistHub lineup — every artist from the research source list (101 unique).
 * Generated from verified research; edit freely.
 *  photo:     base path; '.webp' (≤640px) and '-sm.webp' (320px) variants exist. null = photo pending.
 *  spotifyId: official Spotify artist profile (powers the in-site player).
 *  video:     embeddable YouTube performance (official artist / label / festival channels).
 *  bio:       short description from the artist's Wikipedia article (null when none exists).
 */
export type Artist = {
  name: string
  slug: string
  genres: string[]
  spotifyId: string
  photo: string | null
  featured: boolean
  credit: { author: string; license: string; url: string } | null
  video: { id: string; title: string; channel: string } | null
  bio: { text: string; source: string } | null
}

export const artists: Artist[] = [
  {
    "name": "Atif Aslam",
    "slug": "atif-aslam",
    "genres": [
      "Singer"
    ],
    "spotifyId": "2oSONSC9zQ4UonDKnLqksx",
    "photo": "/media/artists/atif-aslam",
    "featured": true,
    "credit": null,
    "video": {
      "id": "u_tWagaUbJ4",
      "title": "Surprised a fan on stage in Dubai | vlog",
      "channel": "Atif Aslam"
    },
    "bio": {
      "text": "Atif Aslam, also known mononymously by the hypocorism Aadeez, is a Pakistani playback singer, songwriter, composer, and actor. He has recorded many songs in both Pakistani films and Indian films, and is known for his vocal belting technique.",
      "source": "https://en.wikipedia.org/wiki/Atif_Aslam"
    }
  },
  {
    "name": "Rahat Fateh Ali Khan",
    "slug": "rahat-fateh-ali-khan",
    "genres": [
      "Sufi & Qawwali"
    ],
    "spotifyId": "3OLGltG8UPIea8sA4w0yg0",
    "photo": "/media/artists/rahat-fateh-ali-khan",
    "featured": true,
    "credit": null,
    "video": {
      "id": "26AVV-dC0BU",
      "title": "Meray Pass Tum Ho | Ustad Rahat Fateh Ali Khan | Kala Ramnath | Sufiscore | Live Concert | RAH",
      "channel": "SUFISCORE"
    },
    "bio": {
      "text": "Rahat Fateh Ali Khan is a Pakistani Punjabi singer, primarily of Qawwali, a form of Sufi devotional music. Khan is one of the most popular and highest paid singers in Pakistan.",
      "source": "https://en.wikipedia.org/wiki/Rahat_Fateh_Ali_Khan"
    }
  },
  {
    "name": "Ali Zafar",
    "slug": "ali-zafar",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "3cKNppGLfcxdt9CtoHEZmQ",
    "photo": "/media/artists/ali-zafar",
    "featured": true,
    "credit": null,
    "video": {
      "id": "NV0UFc7U0tU",
      "title": "Ali Zafar Lux Style Awards Opening Ceremony Magical Performance",
      "channel": "Ali Zafar"
    },
    "bio": {
      "text": "Ali Zafar is a Pakistani singer-songwriter, actor, model, producer, screenwriter and painter. He started out on Pakistani television as an actor before becoming a popular musician, later also established a career in Bollywood and his success led many Pakistani actors to venture into Hindi films.",
      "source": "https://en.wikipedia.org/wiki/Ali_Zafar"
    }
  },
  {
    "name": "Aima Baig",
    "slug": "aima-baig",
    "genres": [
      "Singer"
    ],
    "spotifyId": "2MNI4W0Pblx8NF4WvutxgA",
    "photo": "/media/artists/aima-baig",
    "featured": true,
    "credit": {
      "author": "VOA Urdu",
      "license": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Aima_Baig_2023_(1).png"
    },
    "video": {
      "id": "gsRaNokBRcQ",
      "title": "Aima Baig | Unplugged Cover | Tere Hawale x Akhiyaan Milawanga x  Apna Bana Le",
      "channel": "Aima Baig Official"
    },
    "bio": {
      "text": "Aima Noor-ul Ain Baig is a Pakistani singer, known for her playback singing in films and television, including Lahore Se Aagey, Teefa in Trouble, and Chupan Chupai. She has also notably appeared on Mazaaq Raat, Coke Studio Pakistan, and at the musical occasions of the Pakistan Super League.",
      "source": "https://en.wikipedia.org/wiki/Aima_Baig"
    }
  },
  {
    "name": "Asim Azhar",
    "slug": "asim-azhar",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1ZChN8G1Y7CJ0TXbrvblwS",
    "photo": "/media/artists/asim-azhar",
    "featured": true,
    "credit": null,
    "video": {
      "id": "N39UtM_6RfY",
      "title": "Aarzu (with Asim Azhar) Official Music Video | Asim Azhar, Noor, Khan, Madhurxo",
      "channel": "Asim Azhar and 2 more"
    },
    "bio": {
      "text": "Asim Azhar is a Pakistani singer, songwriter, musician and an actor. He started his career as a singer on YouTube, covering contemporary Western songs before he became a prominent figure.",
      "source": "https://en.wikipedia.org/wiki/Asim_Azhar"
    }
  },
  {
    "name": "Bilal Saeed",
    "slug": "bilal-saeed",
    "genres": [
      "Singer"
    ],
    "spotifyId": "7hHDO4bJGlEaEHlY2lj1eZ",
    "photo": "/media/artists/bilal-saeed",
    "featured": true,
    "credit": null,
    "video": {
      "id": "VUE1FRZ5k94",
      "title": "12 Saal | Bilal Saeed | World Culture Festival Karachi 2025 | @acpkhi  ​",
      "channel": "ACP MUSIC"
    },
    "bio": {
      "text": "Bilal Saeed is a Pakistani singer-songwriter, music producer and composer. He is best known for his singles \"12 Saal\", \"Adhi Adhi Raat \" and 'Teri Khair Mangdi\", the latter of which was also used in the 2016 Bollywood film Baar Baar Dekho.",
      "source": "https://en.wikipedia.org/wiki/Bilal_Saeed"
    }
  },
  {
    "name": "Sahir Ali Bagga",
    "slug": "sahir-ali-bagga",
    "genres": [
      "Singer"
    ],
    "spotifyId": "4cxl9RcyEbY0koslSaEKLY",
    "photo": "/media/artists/sahir-ali-bagga",
    "featured": true,
    "credit": null,
    "video": {
      "id": "KYxeH093cLo",
      "title": "Sahir Ali Bagga live Concert | Roye Roye |",
      "channel": "Sahir Ali Bagga"
    },
    "bio": {
      "text": "Sahir Ali Bagga is a Pakistani singer, music director and composer from Lahore, who composes music for Lollywood and other independent singers. Recently he has composed music for the Pakistani movie, Zinda Bhaag.",
      "source": "https://en.wikipedia.org/wiki/Sahir_Ali_Bagga"
    }
  },
  {
    "name": "Sehar Gul Khan",
    "slug": "sehar-gul-khan",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1REoitWY7dtWTikiEjoeVk",
    "photo": "/media/artists/sehar-gul-khan",
    "featured": true,
    "credit": null,
    "video": {
      "id": "bGyOxjJe36Q",
      "title": "Bol Kaffara Mashup by Sehar Gul Khan | Hum Bridal Couture Week | Asim Raza MusiCamp",
      "channel": "Sehar Gul Khan"
    },
    "bio": null
  },
  {
    "name": "Tahir Abbas",
    "slug": "tahir-abbas",
    "genres": [
      "Singer"
    ],
    "spotifyId": "4mBS6YbM7OV0XNIfwxaOpX",
    "photo": "/media/artists/tahir-abbas",
    "featured": true,
    "credit": null,
    "video": {
      "id": "1K8gJ5_p0ps",
      "title": "London To Lahore | Tahir Abbas | Punjabi Bhangra Dance Song Official Video",
      "channel": "Tahir Abbas Raja"
    },
    "bio": null
  },
  {
    "name": "Kashif Ali Babar",
    "slug": "kashif-ali-babar",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1yvFwbn2g2LzY6CuTbfANQ",
    "photo": "/media/artists/kashif-ali-babar",
    "featured": true,
    "credit": null,
    "video": {
      "id": "R6VBMcJkf38",
      "title": "O Saathi Re | Romantic Song by Kashif Ali Babar | Satrangia Season 1 | 7 Colors Of Music",
      "channel": "Khurram Latifi"
    },
    "bio": null
  },
  {
    "name": "Nabeel Shaukat Ali",
    "slug": "nabeel-shaukat-ali",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1NkQbSzN7LhkURNg2ChZMp",
    "photo": "/media/artists/nabeel-shaukat-ali",
    "featured": true,
    "credit": null,
    "video": {
      "id": "2-amkPZ3GOw",
      "title": "Chamakte Chaand ko | Sur Kshetra | Live Performance by Nabeel Shaukat Ali",
      "channel": "Nabeel Shaukat Ali"
    },
    "bio": {
      "text": "Nabeel Shaukat Ali is a Pakistani singer. He won Sur Kshetra, a singing talent show – the musical battle between teams of two neighboring countries: Pakistan and India aired simulcast on Geo TV, Sahara One, Colors TV, AAG TV as well as Rishtey.",
      "source": "https://en.wikipedia.org/wiki/Nabeel_Shaukat_Ali"
    }
  },
  {
    "name": "Yo Yo Honey Singh",
    "slug": "yo-yo-honey-singh",
    "genres": [
      "International"
    ],
    "spotifyId": "7uIbLdzzSEqnX0Pkrb56cR",
    "photo": "/media/artists/yo-yo-honey-singh",
    "featured": true,
    "credit": null,
    "video": {
      "id": "nMyefBnpXQI",
      "title": "Yo Yo Honey Singh and Mafiamundeer at Deen Dayal Upadhyaya College Delhi - Part 1",
      "channel": "Yo Yo Honey Singh"
    },
    "bio": {
      "text": "Hirdesh Singh, known professionally as Yo Yo Honey Singh, is an Indian singer, music producer and actor. He commenced his career as a hip-hop music producer in 2003, working as a session and recording artist within the underground music scene until the release of his debut studio album, International Villager.",
      "source": "https://en.wikipedia.org/wiki/Yo_Yo_Honey_Singh"
    }
  },
  {
    "name": "Guru Randhawa",
    "slug": "guru-randhawa",
    "genres": [
      "International"
    ],
    "spotifyId": "5rQoBDKFnd1n6BkdbgVaRL",
    "photo": "/media/artists/guru-randhawa",
    "featured": false,
    "credit": null,
    "video": {
      "id": "iOgR7hi90Ac",
      "title": "GURU RANDHAWA - “DOPAMINE“ MV",
      "channel": "Guru Randhawa"
    },
    "bio": {
      "text": "Gursharanjot Singh \"Guru\" Randhawa is an Indian singer, songwriter and music composer associated with Punjabi, bhangra, indi-pop and Bollywood music. Guru Randhawa's debut song was \"Same Girl\" in collaboration with Arjun.",
      "source": "https://en.wikipedia.org/wiki/Guru_Randhawa"
    }
  },
  {
    "name": "Jasmine Sandlas",
    "slug": "jasmine-sandlas",
    "genres": [
      "International"
    ],
    "spotifyId": "0mJDQBWytBhOh5JB1DOQ1c",
    "photo": "/media/artists/jasmine-sandlas",
    "featured": false,
    "credit": null,
    "video": {
      "id": "OxXKDGO-MYQ",
      "title": "LAAVAN (Music Video) Jasmine Sandlas | Mofusion | Pro Media",
      "channel": "Jasmine Sandlas"
    },
    "bio": {
      "text": "Jasmine Sandlas is an Indian-American singer, songwriter and television personality who mainly sings Punjabi songs. Sandlas was born in Jalandhar, India and raised in Stockton, California.",
      "source": "https://en.wikipedia.org/wiki/Jasmine_Sandlas"
    }
  },
  {
    "name": "Hadiqa Kiani",
    "slug": "hadiqa-kiani",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "24X1z32aFn59XU4P9Vh9gP",
    "photo": "/media/artists/hadiqa-kiani",
    "featured": false,
    "credit": null,
    "video": {
      "id": "vH_RJazEutk",
      "title": "Hadiqa Kiani Live | Boohey Barian & Mast Nazron | 14th August, 2025",
      "channel": "Hadiqa Kiani Official"
    },
    "bio": {
      "text": "Hadiqa Kiani is a Pakistani singer, songwriter, guitarist, actress, and social worker. Along with Urdu and Punjabi, she has also sung songs in various local and international languages.",
      "source": "https://en.wikipedia.org/wiki/Hadiqa_Kiani"
    }
  },
  {
    "name": "Shafqat Amanat Ali",
    "slug": "shafqat-amanat-ali",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5SuRAj1A9FEHj5NxS86YAm",
    "photo": "/media/artists/shafqat-amanat-ali",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ru_5PA8cwkE",
      "title": "Mitwa - Full Video | Shahrukh Khan | Rani Mukherjee | Shafqat Amanat Ali | Shankar Mahadevan | KANK",
      "channel": "Sony Music India"
    },
    "bio": {
      "text": "Shafqat Amanat Ali Khan is a Pakistani pop and classical singer, songwriter, and composer belonging to the Patiala Gharana tradition of music. He was the lead vocalist of the Pakistani pop rock band Fuzön until 2006 and is a prominent playback singer in the Pakistani television industry.",
      "source": "https://en.wikipedia.org/wiki/Shafqat_Amanat_Ali"
    }
  },
  {
    "name": "Ali Sethi",
    "slug": "ali-sethi",
    "genres": [
      "Singer"
    ],
    "spotifyId": "3NegWDGp038A3FIi3gSYzl",
    "photo": "/media/artists/ali-sethi",
    "featured": false,
    "credit": null,
    "video": {
      "id": "DHettiwgGcw",
      "title": "ALI SETHI and ZAKIR KHAN | BAJU BAND and INSTA MEET",
      "channel": "Ali Sethi"
    },
    "bio": {
      "text": "Ali Aziz Sethi is a Pakistani-American singer, songwriter, composer, and author. Born to journalists and politicians Najam Sethi and Jugnu Mohsin, Sethi rose to prominence with his debut novel, The Wish Maker.",
      "source": "https://en.wikipedia.org/wiki/Ali_Sethi"
    }
  },
  {
    "name": "Farhan Saeed",
    "slug": "farhan-saeed",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "1W67L8OH9z7C3b9YJJbVYq",
    "photo": "/media/artists/farhan-saeed",
    "featured": false,
    "credit": null,
    "video": {
      "id": "O2p9pnKoqZE",
      "title": "Tu Thori Dair",
      "channel": "Farhan Saeed Butt"
    },
    "bio": {
      "text": "Farhan Saeed is a Pakistani singer-songwriter, actor and entrepreneur. Saeed is the former lead vocalist of the Pakistani band Jal and owns the Cafe Rock restaurant in Lahore.",
      "source": "https://en.wikipedia.org/wiki/Farhan_Saeed"
    }
  },
  {
    "name": "Shae Gill",
    "slug": "shae-gill",
    "genres": [
      "Singer"
    ],
    "spotifyId": "3bWIy9AUrQdiNeS62Bp3OP",
    "photo": "/media/artists/shae-gill",
    "featured": false,
    "credit": null,
    "video": {
      "id": "Z-W0LOvlTns",
      "title": "Insecurity | Shae Gill | Official Music Video",
      "channel": "Shae Gill"
    },
    "bio": {
      "text": "Anushae Babar Gill, professionally known as Shae Gill, is a Pakistani singer, mostly working in Punjabi and Urdu music industry. She rose to prominence after her world-famous Punjabi-Urdu duet song \"Pasoori\" with Ali Sethi, in Coke Studio season 14.",
      "source": "https://en.wikipedia.org/wiki/Shae_Gill"
    }
  },
  {
    "name": "Momina Mustehsan",
    "slug": "momina-mustehsan",
    "genres": [
      "Singer"
    ],
    "spotifyId": "7J2gs5q2wLq6lU4q4wkyuV",
    "photo": "/media/artists/momina-mustehsan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "VcDYyicQtgU",
      "title": "Tera Woh Pyar (Nawazishein Karam)",
      "channel": "MominaMustehsan"
    },
    "bio": {
      "text": "Momina Mustehsan is a Pakistani singer. In 2017, BBC named her one of the 100 most influential women, and the following year, Forbes featured her among its \"30 Under 30\" Asia list along with nine other Pakistani individuals.",
      "source": "https://en.wikipedia.org/wiki/Momina_Mustehsan"
    }
  },
  {
    "name": "Asrar Shah",
    "slug": "asrar-shah",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2pLpp8LjPF5qJAj8T3zzPn",
    "photo": "/media/artists/asrar-shah",
    "featured": false,
    "credit": null,
    "video": {
      "id": "d78yDTyiVyw",
      "title": "Unplugged Medley | Asrar",
      "channel": "Asrar"
    },
    "bio": {
      "text": "Syed Asrar Shah better known as Asrar is a Pakistani singer-songwriter, musician, composer and writer based in Lahore. He is known for his Bollywood debut with Afghan Jalebi in the 2015 film Phantom.",
      "source": "https://en.wikipedia.org/wiki/Asrar_%28musician%29"
    }
  },
  {
    "name": "AUR Band",
    "slug": "aur-band",
    "genres": [
      "Singer"
    ],
    "spotifyId": "4iDxMuThupamxFo4rqLZS0",
    "photo": "/media/artists/aur-band",
    "featured": false,
    "credit": null,
    "video": {
      "id": "AX6OrbgS8lI",
      "title": "Tu Hai Kahan by AUR | تو ہے کہاں (Official Music Video)",
      "channel": "AUR"
    },
    "bio": null
  },
  {
    "name": "Abdul Hannan",
    "slug": "abdul-hannan",
    "genres": [
      "Pop & Rock",
      "Singer"
    ],
    "spotifyId": "5mWQT8CLTa4mAQAJdFjHb1",
    "photo": "/media/artists/abdul-hannan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ILDx0TrnY1E",
      "title": "Khasara - Live at TAH Experience Karachi 2026",
      "channel": "Abdul Hannan"
    },
    "bio": null
  },
  {
    "name": "Abida Parveen",
    "slug": "abida-parveen",
    "genres": [
      "Sufi & Qawwali"
    ],
    "spotifyId": "4EkSOXM6psqNE4w6j0tEEl",
    "photo": "/media/artists/abida-parveen",
    "featured": false,
    "credit": null,
    "video": {
      "id": "pGaWRdyZQNE",
      "title": "Teray Ishq Nachaya | Abida Parveen | Official",
      "channel": "Abida Parveen"
    },
    "bio": {
      "text": "Abida Parveen is a Pakistani singer, composer, musician of Sufi music, painter and an entrepreneur. Often dubbed the Queen of Sufi music, Parveen is one of the highest-paid and most decorated vocalists in Pakistan.",
      "source": "https://en.wikipedia.org/wiki/Abida_Parveen"
    }
  },
  {
    "name": "Abrar ul Haq",
    "slug": "abrar-ul-haq",
    "genres": [
      "Pop & Rock",
      "Folk"
    ],
    "spotifyId": "5Z1MqXZgG3ooTyK3oqQVpw",
    "photo": "/media/artists/abrar-ul-haq",
    "featured": false,
    "credit": null,
    "video": {
      "id": "r7eH9lw_4S8",
      "title": "Abrar Ul Haq I Punjab Culture Song I Official Music Video",
      "channel": "Abrar ul haq"
    },
    "bio": {
      "text": "Abrar-ul-Haq is a Pakistani singer-songwriter, philanthropist, and former politician. His debut 1995 album Billo De Ghar sold over 16 million copies worldwide, which made him a household name and granted him the title of \"King of Pakistani pop and bhangra\".",
      "source": "https://en.wikipedia.org/wiki/Abrar-ul-Haq"
    }
  },
  {
    "name": "Afshan Zaibi",
    "slug": "afshan-zaibi",
    "genres": [
      "Folk"
    ],
    "spotifyId": "0YfMhzjgShTv7xGH0bqwY6",
    "photo": "/media/artists/afshan-zaibi",
    "featured": false,
    "credit": null,
    "video": {
      "id": "3a7s-yAkzMA",
      "title": "Kali Kali Zulfon -  Qawali Afshan Zaibe Live Show   Afshan Zaibe Music",
      "channel": "Afshan Zaibe Music"
    },
    "bio": null
  },
  {
    "name": "Afusic",
    "slug": "afusic",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "1pS0qiLG23HMMLFwsQALKx",
    "photo": "/media/artists/afusic",
    "featured": false,
    "credit": null,
    "video": {
      "id": "UNMPkVhSZSo",
      "title": "Dil | Coke Studio Nu.WAV",
      "channel": "AFUSIC"
    },
    "bio": {
      "text": "Affan Khan \"Afusic\" is a Pakistani rapper, singer, songwriter, and lyricist known for fusing traditional South Asian melodies and themes with contemporary hip-hop beats. His song \"Pal Pal\" featuring Ali Soomro, became one of the most-viewed Pakistani YouTube videos with more than 500 million views.",
      "source": "https://en.wikipedia.org/wiki/Afusic"
    }
  },
  {
    "name": "Ahmed Jahanzeb",
    "slug": "ahmed-jahanzeb",
    "genres": [
      "Singer"
    ],
    "spotifyId": "2mwbuz349OET9y5xYFUnrR",
    "photo": "/media/artists/ahmed-jahanzeb",
    "featured": false,
    "credit": null,
    "video": {
      "id": "qf7GffyymkQ",
      "title": "Tera Mera Hai Pyar Amar- Ahmed Jahanzeb (❤️Live Performance)",
      "channel": "Ahmed Jahanzeb"
    },
    "bio": {
      "text": "Ahmed Jahanzeb Usmani is a Pakistani pop singer and composer. He was born in Karachi, Sindh, Pakistan.",
      "source": "https://en.wikipedia.org/wiki/Ahmed_Jahanzeb"
    }
  },
  {
    "name": "Akbar Ali Khan",
    "slug": "akbar-ali-khan",
    "genres": [
      "Singer"
    ],
    "spotifyId": "05YKbyGJeAcnQJxManto4S",
    "photo": "/media/artists/akbar-ali-khan",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": null
  },
  {
    "name": "Akhtar Chanal Zahri",
    "slug": "akhtar-chanal-zahri",
    "genres": [
      "Folk"
    ],
    "spotifyId": "3ksxqQoPGgPNJOgUgJbYGm",
    "photo": "/media/artists/akhtar-chanal-zahri",
    "featured": false,
    "credit": null,
    "video": {
      "id": "6iDMY7mNv-s",
      "title": "Daanah Pah Daanah | Akhtar Chanal Zahri | World Culture Festival Karachi 2024 | @acpkhi",
      "channel": "ACP MUSIC"
    },
    "bio": {
      "text": "Akhtar Chanal Zahri is a Baloch folk singer from Pakistan. He is famous for his singing in Coke Studio Pakistan.",
      "source": "https://en.wikipedia.org/wiki/Akhtar_Chanal_Zahri"
    }
  },
  {
    "name": "Akram Rahi",
    "slug": "akram-rahi",
    "genres": [
      "Folk"
    ],
    "spotifyId": "65NiGhWaMe5qljqbjqUB68",
    "photo": "/media/artists/akram-rahi",
    "featured": false,
    "credit": null,
    "video": {
      "id": "9PZF9-KNNKg",
      "title": "Punjab Ik Ney | Akram Rahi | Live Show In Rajasthan, India 2015 | Song 6",
      "channel": "Akram Rahi"
    },
    "bio": null
  },
  {
    "name": "Ali Azmat",
    "slug": "ali-azmat",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "38lgkItatcpCc0I9hV4nEr",
    "photo": "/media/artists/ali-azmat",
    "featured": false,
    "credit": null,
    "video": {
      "id": "L1FwzisXLQM",
      "title": "CALL & Ali Azmat   - Dharti Ke Khuda (Live at the RedBull SoundClash Karachi)",
      "channel": "Call"
    },
    "bio": {
      "text": "Ali Azmat Butt is a Pakistani singer-songwriter, musician and actor. He is best known as the lead singer for the influential Sufi rock band Junoon and for his subsequent solo career, followed by an acting career.",
      "source": "https://en.wikipedia.org/wiki/Ali_Azmat"
    }
  },
  {
    "name": "Ali Tariq",
    "slug": "ali-tariq",
    "genres": [
      "Singer"
    ],
    "spotifyId": "4wHEgQRX5aQHzAtXoGuiVk",
    "photo": "/media/artists/ali-tariq",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ovTe2zq6Uo8",
      "title": "Ali Tariq | Jaaun Kahan - Official Video",
      "channel": "Ali Tariq"
    },
    "bio": null
  },
  {
    "name": "Amanat Ali",
    "slug": "amanat-ali",
    "genres": [
      "Singer"
    ],
    "spotifyId": "3W6xwT7LnBITpBcqdRq3lm",
    "photo": "/media/artists/amanat-ali",
    "featured": false,
    "credit": null,
    "video": {
      "id": "7kIAspuuLUQ",
      "title": "SAADGI | Amanat Ali | Official Music Video",
      "channel": "Amanat Ali"
    },
    "bio": {
      "text": "Amanat Ali is a Pakistani classical, pop and playback singer. Amanat was featured as a playback singer in a few Indian and Pakistani films.",
      "source": "https://en.wikipedia.org/wiki/Amanat_Ali_%28singer%29"
    }
  },
  {
    "name": "Annie Khalid",
    "slug": "annie-khalid",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "5XBmZrlXvFwGzktoWyyUsK",
    "photo": "/media/artists/annie-khalid",
    "featured": false,
    "credit": null,
    "video": {
      "id": "dGFMkf5Pl_M",
      "title": "Kiya Yehi Piyar Hai",
      "channel": "Annie Khalid"
    },
    "bio": {
      "text": "Noor-ul-Ain Khalid, known professionally as Annie Khalid, is a Pakistani-born British singer and model. She rose to fame in Pakistan in 2006, after releasing the single \"Mahiya\"; the song was used in the 2007 film Awarapan in India and became the most-played Pakistani song of 2005, 2006 and 2007.",
      "source": "https://en.wikipedia.org/wiki/Annie_Khalid"
    }
  },
  {
    "name": "Annural Khalid",
    "slug": "annural-khalid",
    "genres": [
      "Pop & Rock",
      "Singer"
    ],
    "spotifyId": "1nCZUpBIcyOxufOx0lPeIW",
    "photo": "/media/artists/annural-khalid",
    "featured": false,
    "credit": null,
    "video": {
      "id": "rxg-kH73SOM",
      "title": "Chori Chupke | Annural Khalid | Official Music Video",
      "channel": "Annural Khalid"
    },
    "bio": {
      "text": "Annural Khalid is a Pakistani singer-songwriter known for her soulful voice, chill pop, and R&B influences. She gained prominence with tracks like Trust Issues and Dil De Bol, and has become one of Pakistan’s rapidly rising music stars, earning international attention.",
      "source": "https://en.wikipedia.org/wiki/Annural_Khalid"
    }
  },
  {
    "name": "Aoun Ali Khan",
    "slug": "aoun-ali-khan",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "6Ibl81MKFi8WOodjrfabKf",
    "photo": "/media/artists/aoun-ali-khan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ZOELddVQhCo",
      "title": "Ranjha Ban Bethe Aan - Aoun Ali Khan (Official Music Video)",
      "channel": "Aoun Ali Khan"
    },
    "bio": null
  },
  {
    "name": "Arieb Azhar",
    "slug": "arieb-azhar",
    "genres": [
      "Singer"
    ],
    "spotifyId": "0IuKvmIDo3KrY937MVh08P",
    "photo": "/media/artists/arieb-azhar",
    "featured": false,
    "credit": null,
    "video": {
      "id": "XVTYVuwf-Ac",
      "title": "Arieb Azhar | Aaj To Kehde | Live in Chicago",
      "channel": "Arieb Azhar"
    },
    "bio": {
      "text": "Arieb Azhar is a Pakistani musician known for his renderings of traditional Sufi poetry and folk songs.",
      "source": "https://en.wikipedia.org/wiki/Arieb_Azhar"
    }
  },
  {
    "name": "Arif Lohar",
    "slug": "arif-lohar",
    "genres": [
      "Folk"
    ],
    "spotifyId": "1zs5AOsqD2b0YfmGNfWni4",
    "photo": "/media/artists/arif-lohar",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ATA3pAAzSOQ",
      "title": "Lohar Boys | Do You Know! Lahore | Arif Lohar | New Debut Video | Arif Lohar Sons | Alam Lohar |",
      "channel": "Arif Lohar"
    },
    "bio": {
      "text": "Arif Lohar is a Pakistani singer associated with Punjabi folk music and an occasional actor. The son of the renowned folk singer Alam Lohar, Arif Lohar became popular in Pakistan and India after his famous song \"Jugni\" with Nooran Lal in 2006.",
      "source": "https://en.wikipedia.org/wiki/Arif_Lohar"
    }
  },
  {
    "name": "Asif Ali Santoo",
    "slug": "asif-ali-santoo",
    "genres": [
      "Singer"
    ],
    "spotifyId": "7s0PycTOeUooemyHShxwyz",
    "photo": "/media/artists/asif-ali-santoo",
    "featured": false,
    "credit": null,
    "video": {
      "id": "PX0LRG9qLH0",
      "title": "Shah E Mardan E Ali Ustad Asif Ali Santoo Khan Live Performance In Baisakhi Mela Nankana Sahib",
      "channel": "Asif Ali Khan Santoo"
    },
    "bio": null
  },
  {
    "name": "Attaullah Khan",
    "slug": "attaullah-khan",
    "genres": [
      "Folk"
    ],
    "spotifyId": "5goEfEtiQpnBEZBfGGeCrL",
    "photo": "/media/artists/attaullah-khan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "mVfEKoDzuUo",
      "title": "Idhar Zindigi Ka Janaza",
      "channel": "Attaullah Khan Esakhelvi"
    },
    "bio": {
      "text": "Attaullah Khan Niazi SI PP, known professionally as Attaullah Khan Esakhelvi, is a Pakistani musician, singer, poet, and occasional actor from Isakhel in Mianwali District, Punjab. He is mainly associated with the folk music of Punjab and has written various songs and poems in the Saraiki language.",
      "source": "https://en.wikipedia.org/wiki/Attaullah_Khan_Esakhelvi"
    }
  },
  {
    "name": "Bayaan",
    "slug": "bayaan",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "3atMq790wQ7IqjeSO0HFeP",
    "photo": "/media/artists/bayaan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "09Urt8CSQAA",
      "title": "Bayaan | Sherazam - Safar",
      "channel": "Bayaan"
    },
    "bio": {
      "text": "Bayaan is an alternative rock band from Lahore, Pakistan. They won the Pepsi Battle of the Bands Season 3 in 2018.",
      "source": "https://en.wikipedia.org/wiki/Bayaan_%28band%29"
    }
  },
  {
    "name": "Bilal Maqsood",
    "slug": "bilal-maqsood",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "0umllbUu4NQwcK2SLj7lkE",
    "photo": "/media/artists/bilal-maqsood",
    "featured": false,
    "credit": null,
    "video": {
      "id": "QBc5IQGF2Dc",
      "title": "Naya Naya - Bilal Maqsood - Song",
      "channel": "Bilal Maqsood"
    },
    "bio": {
      "text": "Bilal Maqsood is a Pakistani singer-songwriter, composer, music video director and painter, better known for being a founding member of the pop-rock band Strings.",
      "source": "https://en.wikipedia.org/wiki/Bilal_Maqsood"
    }
  },
  {
    "name": "Bohemia",
    "slug": "bohemia",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "0SWOtgI95g7oVrP9halrmP",
    "photo": "/media/artists/bohemia",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ZHXyTvylv-U",
      "title": "BOHEMIA - Diwana (Official Audio) Classic",
      "channel": "BOHEMIA"
    },
    "bio": {
      "text": "Roger David, known professionally as Bohemia, is a Pakistani-American singer-songwriter, rapper, and record producer. He is regarded as one of the pioneers of the Desi hip hop industry and is mainly associated with Punjabi hip-hop music.",
      "source": "https://en.wikipedia.org/wiki/Bohemia_%28rapper%29"
    }
  },
  {
    "name": "Damia Farooq",
    "slug": "damia-farooq",
    "genres": [
      "Singer"
    ],
    "spotifyId": "40mptgZdmTpnns58ofiK7Y",
    "photo": "/media/artists/damia-farooq",
    "featured": false,
    "credit": null,
    "video": {
      "id": "XLxrqP0YDlY",
      "title": "Maula Maula - Damia Farooq & Parisa Farooq  performing their Single in Concert.",
      "channel": "Damia Farooq"
    },
    "bio": {
      "text": "Damia Farooq is a Pakistani singer-songwriter and musician. Starting her career at the age of thirteen in 2012, she released her debut album Damia Debut which consisted eight tracks including three music videos.",
      "source": "https://en.wikipedia.org/wiki/Damia_Farooq"
    }
  },
  {
    "name": "Dr Masuma Anwar",
    "slug": "dr-masuma-anwar",
    "genres": [
      "Singer"
    ],
    "spotifyId": "55DHZ4eEuBZM0xfX7bCX1H",
    "photo": "/media/artists/dr-masuma-anwar",
    "featured": false,
    "credit": null,
    "video": {
      "id": "pGYtuIY5RH4",
      "title": "Kaali Kaali Zulfon | Dr Masuma ",
      "channel": "Masuma Anwar Official"
    },
    "bio": null
  },
  {
    "name": "Elizabeth Rai",
    "slug": "elizabeth-rai",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1CtgscCU6qrbU6LMkSNxhb",
    "photo": "/media/artists/elizabeth-rai",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": null
  },
  {
    "name": "Eva B",
    "slug": "eva-b",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "6uKDXHJSM9VI5H6FhONorO",
    "photo": "/media/artists/eva-b",
    "featured": false,
    "credit": null,
    "video": {
      "id": "-EYqm5gIwKM",
      "title": "Eva B & Zaigham – “Jal Raha Hoon Main” (Live Performance)",
      "channel": "Eva B"
    },
    "bio": {
      "text": "Eva B is a Pakistani rapper known for her Urdu and Balochi lyricism.",
      "source": "https://en.wikipedia.org/wiki/Eva_B"
    }
  },
  {
    "name": "Faakhir Mehmood",
    "slug": "faakhir-mehmood",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "6ocVv3L8PefhnpANnoHLuj",
    "photo": "/media/artists/faakhir-mehmood",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ReY3YSltJek",
      "title": "Coke Studio Season 9| Dilruba Na Raazi| Zeb Bangash & Faakhir Mehmood",
      "channel": "Coke Studio Pakistan"
    },
    "bio": {
      "text": "Faakhir Mehmood is a Pakistani singer, keyboardist, composer and music producer. He started out his career with the Pakistani musical group Awaz in 1992.",
      "source": "https://en.wikipedia.org/wiki/Faakhir_Mehmood"
    }
  },
  {
    "name": "Faisal Kapadia",
    "slug": "faisal-kapadia",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "5sJRjMmbbpbEZCtkiZYPCR",
    "photo": "/media/artists/faisal-kapadia",
    "featured": false,
    "credit": null,
    "video": {
      "id": "LVrC7NrzK_8",
      "title": "Faisal Kapadia –Kya Hogaya Hai Mujhay | Official Visualizer",
      "channel": "Faisal Kapadia"
    },
    "bio": {
      "text": "Faisal Kapadia is a Pakistani musician, composer, singer-songwriter, and guitarist. He is best known as the lead vocalist and primary lyricist of rock music band Strings.",
      "source": "https://en.wikipedia.org/wiki/Faisal_Kapadia"
    }
  },
  {
    "name": "Faiz Brothers Qawwal",
    "slug": "faiz-brothers-qawwal",
    "genres": [
      "Sufi & Qawwali"
    ],
    "spotifyId": "0dBxj7bLY9nZ1Larl2KIlS",
    "photo": "/media/artists/faiz-brothers-qawwal",
    "featured": false,
    "credit": null,
    "video": {
      "id": "UG3aZt1Xdps",
      "title": "Ya Ali Mushkil Kusha | Faiz Brothers Live Performance | Powerful Qawwali | Corporate Event 2025",
      "channel": "Faiz Brothers"
    },
    "bio": null
  },
  {
    "name": "Falak Shabir",
    "slug": "falak-shabir",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "0kmtdziYTHrKtoHlGElunM",
    "photo": "/media/artists/falak-shabir",
    "featured": false,
    "credit": null,
    "video": {
      "id": "SmE856v3Jbk",
      "title": "Falak Shabir Tu Mera Dil (Official Video)",
      "channel": "Falak Shabir"
    },
    "bio": null
  },
  {
    "name": "Farah Anwar",
    "slug": "farah-anwar",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5MrxE6NQJnvup2OqoDkHVc",
    "photo": "/media/artists/farah-anwar",
    "featured": false,
    "credit": null,
    "video": {
      "id": "WktfyxRt2nQ",
      "title": "Pai Sajdi Ay Tasveed Teri | Live Singing | Farah Anwar Official | Madam Noor Jahan | Events | 2023",
      "channel": "Farah Anwar"
    },
    "bio": null
  },
  {
    "name": "Fareed Ayaz",
    "slug": "fareed-ayaz",
    "genres": [
      "Sufi & Qawwali"
    ],
    "spotifyId": "4IodA7kOT3aXLU9by0lATP",
    "photo": "/media/artists/fareed-ayaz",
    "featured": false,
    "credit": null,
    "video": {
      "id": "97xQNtsul4w",
      "title": "Fareed Ayaz & Abu Mohammad Qawaal | Ragas Live Festival 2026",
      "channel": "Pioneer Works and NYC Radio Live"
    },
    "bio": {
      "text": "Ghulam Fariduddin Ayaz Al-Hussaini Qawwal is a Pakistani Sufi devotional singer. He belongs to the well-known Qawwal family, known as the Qawwal Bacchon ka Gharana of Delhi.",
      "source": "https://en.wikipedia.org/wiki/Fareed_Ayaz"
    }
  },
  {
    "name": "Fariha Pervez",
    "slug": "fariha-pervez",
    "genres": [
      "Singer"
    ],
    "spotifyId": "76zo0c28umB2V9unPHhyKd",
    "photo": "/media/artists/fariha-pervez",
    "featured": false,
    "credit": null,
    "video": {
      "id": "ssc5vRxvuk4",
      "title": "Coke Studio Season 7| Jhoolay Laal| Sajjad Ali & Fariha Pervez",
      "channel": "Coke Studio Pakistan"
    },
    "bio": {
      "text": "Fariha Pervez is a Pakistani pop singer-songwriter, and music producer. She is specially known for the rendition of various popular and famous ghazals.",
      "source": "https://en.wikipedia.org/wiki/Fariha_Pervez"
    }
  },
  {
    "name": "Ghulam Ali",
    "slug": "ghulam-ali",
    "genres": [
      "Singer"
    ],
    "spotifyId": "62mCohf6aiF3nryWghwCxM",
    "photo": "/media/artists/ghulam-ali",
    "featured": false,
    "credit": null,
    "video": {
      "id": "wRMAlg8M06U",
      "title": "Bachain Bahut Phirta (Live In India / 1982)",
      "channel": "Ghulam Ali Khan - Topic"
    },
    "bio": {
      "text": "Ustad Ghulam Ali is a Pakistani ghazal singer of the Patiala Gharana. He is regarded as one of the leading ghazal singers of his era who has also been a prominent playback singer in Bollywood.",
      "source": "https://en.wikipedia.org/wiki/Ghulam_Ali_%28singer%29"
    }
  },
  {
    "name": "Gul Panra",
    "slug": "gul-panra",
    "genres": [
      "Folk"
    ],
    "spotifyId": "3fuVoj41Ig8pV6J55JU1NS",
    "photo": "/media/artists/gul-panra",
    "featured": false,
    "credit": null,
    "video": {
      "id": "7mFNRuPKZH0",
      "title": "Pukhtany Khkoli De | Pashto Song | Gul Panra OFFICIAL SONG Pukhtany Khkoli De",
      "channel": "Gul Panra Official"
    },
    "bio": {
      "text": "Mehnaz, known professionally as Gul Panra, is a Pakistani folk singer and touring artist, mainly associated with Pashto language music industry. Her live concerts are famous in Pakistan and she has also performed in the United Kingdom and Afghanistan.",
      "source": "https://en.wikipedia.org/wiki/Gul_Panra"
    }
  },
  {
    "name": "Hamid Ali Khan",
    "slug": "hamid-ali-khan",
    "genres": [
      "Singer"
    ],
    "spotifyId": "4PA27e3ypP9ssjueNFy6PA",
    "photo": "/media/artists/hamid-ali-khan",
    "featured": false,
    "credit": null,
    "video": {
      "id": "lFDzUIoIOyU",
      "title": "Adhuri Mulaqatein | Ustad Hamid Ali Khan | Nayab Ali Khan | New Ghazal 2025 | Official Release",
      "channel": "Ustad Hamid Ali Khan"
    },
    "bio": {
      "text": "Ustad Hamid Ali Khan is a Pakistani classical singer. He belongs to the Patiala gharana, and as such is an exponent of ghazal and classical singing.",
      "source": "https://en.wikipedia.org/wiki/Hamid_Ali_Khan"
    }
  },
  {
    "name": "Hasan Raheem",
    "slug": "hasan-raheem",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "6gIqKYKRmltKfkTnxhMv8V",
    "photo": "/media/artists/hasan-raheem",
    "featured": false,
    "credit": null,
    "video": {
      "id": "HLCJRbZHZg8",
      "title": "Hasan Raheem - Radha | Prod by Umair | Official Music Video",
      "channel": "Hasan Raheem"
    },
    "bio": {
      "text": "Hasan Raheem is a Pakistani singer, songwriter and rapper. He is known for his subtle, laid-back R&B, hip hop styles of music.",
      "source": "https://en.wikipedia.org/wiki/Hasan_Raheem"
    }
  },
  {
    "name": "Hina Nasrullah",
    "slug": "hina-nasrullah",
    "genres": [
      "Singer"
    ],
    "spotifyId": "6xLg3SN4UR6GC5aLO86jYm",
    "photo": "/media/artists/hina-nasrullah",
    "featured": false,
    "credit": null,
    "video": {
      "id": "SLttOkTDrok",
      "title": "Ishq Assan Naal Ki Kiti",
      "channel": "Hina Nasrullah"
    },
    "bio": null
  },
  {
    "name": "Hira Mani",
    "slug": "hira-mani",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1k6QW3yVfWtN4dSbjXioAQ",
    "photo": "/media/artists/hira-mani",
    "featured": false,
    "credit": {
      "author": "BBC Urdu",
      "license": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hira_Mani.png"
    },
    "video": null,
    "bio": null
  },
  {
    "name": "Humaira Arshad",
    "slug": "humaira-arshad",
    "genres": [
      "Folk"
    ],
    "spotifyId": "3jJRl9bVaEMShvhvxzlQWh",
    "photo": "/media/artists/humaira-arshad",
    "featured": false,
    "credit": null,
    "video": {
      "id": "FA48XP7No04",
      "title": "Battiyan Lawa Deyo -  Humaira Arshad -  Official Music Video - New Punjabi Song 2026",
      "channel": "Humaira Arshad"
    },
    "bio": {
      "text": "Humaira Arshad or Humera Arshad is a Pakistani pop singer from Lahore.",
      "source": "https://en.wikipedia.org/wiki/Humaira_Arshad"
    }
  },
  {
    "name": "Humaira Channa",
    "slug": "humaira-channa",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5sAmxrt0XBpk3Z8coDLriL",
    "photo": "/media/artists/humaira-channa",
    "featured": false,
    "credit": null,
    "video": {
      "id": "UwQ94mTBUTA",
      "title": "Humera Channa and Richa Sharma Live Jugal Bandi In Canada | Bahon Mein Chalay aao",
      "channel": "Humaira channa"
    },
    "bio": {
      "text": "Humaira Channa, also known as Humera Channa, is a 6 Nigar Award-winning film playback singer from Pakistan. She has won the 3rd highest number of Nigar Awards in history, ranked only after Noor Jehan and Mehnaz.",
      "source": "https://en.wikipedia.org/wiki/Humaira_Channa"
    }
  },
  {
    "name": "Jabar Abbas",
    "slug": "jabar-abbas",
    "genres": [
      "Singer"
    ],
    "spotifyId": "2cthHttWnQCNDd3O3GQKKm",
    "photo": "/media/artists/jabar-abbas",
    "featured": false,
    "credit": null,
    "video": {
      "id": "-4jeexivpXQ",
      "title": "Jabar Abbas and Aima baig live concert at paragon campus the city school",
      "channel": "Jabar Abbas"
    },
    "bio": {
      "text": "Jabar Abbas is a Pakistani singer-songwriter and musician who started his career in 1997 as child artist. He gained notability during his presidential tenure of Nazir Ahmed Musical Society at Government College University, Lahore from 2003–2007.",
      "source": "https://en.wikipedia.org/wiki/Jabar_Abbas"
    }
  },
  {
    "name": "Jal Band",
    "slug": "jal-band",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2f50lwdTtShldrc5JrA5fU",
    "photo": "/media/artists/jal-band",
    "featured": false,
    "credit": {
      "author": "Sanwalzia",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Goher_Mumtaz_Lead_Vocalist_and_Founder_of_Jal_The_Band_.jpg"
    },
    "video": {
      "id": "DoZgNzRhlDw",
      "title": "TERI YAAD (LIVE) | JAL MEIN KAHIN | AHMED JEHANZEB | GOHER MUMTAZ | JAL THE BAND",
      "channel": "Jal The Band"
    },
    "bio": {
      "text": "Jal is a pop rock band from Lahore, Punjab, Pakistan. The band originally consisted of singer-songwriter and lead guitarist Goher Mumtaz and vocalist Atif Aslam, later joined by bass guitarist Omer Nadeem and Salman Albert on drums in 2003.",
      "source": "https://en.wikipedia.org/wiki/Jal_%28band%29"
    }
  },
  {
    "name": "Jani",
    "slug": "jani",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "63L8XYlQRWRGlg1d4ujXDc",
    "photo": "/media/artists/jani",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": null
  },
  {
    "name": "Javed Bashir",
    "slug": "javed-bashir",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5diMmmNkRVfgUnXJrzXzjZ",
    "photo": "/media/artists/javed-bashir",
    "featured": false,
    "credit": null,
    "video": {
      "id": "qkKjcsIjNTc",
      "title": "Yeh Tune Kya Kia (Live)",
      "channel": "Javed Bashir"
    },
    "bio": {
      "text": "Javed Bashir is a Pakistani playback singer who mainly sings classical songs. Javed has sung songs for many Bollywood movies including Cocktail, Kahaani, Rush, Bombay Talkies, Bhaag Milkha Bhaag, Once Upon ay Time in Mumbai Dobaara!",
      "source": "https://en.wikipedia.org/wiki/Javed_Bashir"
    }
  },
  {
    "name": "Jawad Ahmad",
    "slug": "jawad-ahmad",
    "genres": [
      "Singer"
    ],
    "spotifyId": "2gXOOKY8mmJG6iwHrTq9gp",
    "photo": "/media/artists/jawad-ahmad",
    "featured": false,
    "credit": null,
    "video": {
      "id": "qcP-7SbYA0U",
      "title": "دوستی گانا - جواد احمد | Dosti (Cover) - Jawad Ahmad (New Special Edition)",
      "channel": "Jawad Ahmad"
    },
    "bio": {
      "text": "Jawad Ahmad is a Pakistani pop singer and musician turned politician. Jawad Ahmad is currently chairman of Barabri Party Pakistan, a leftist political party that he founded in 2017.",
      "source": "https://en.wikipedia.org/wiki/Jawad_Ahmad"
    }
  },
  {
    "name": "JAZ-Dhami",
    "slug": "jaz-dhami",
    "genres": [
      "Pop & Rock",
      "Folk"
    ],
    "spotifyId": "5IfJHO9jIE1GVuC517P3nr",
    "photo": "/media/artists/jaz-dhami",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": {
      "text": "Jaswinder Singh Dhami, better known as Jaz Dhami, is a British-Indian playback singer, music producer, and performer.",
      "source": "https://en.wikipedia.org/wiki/Jaz_Dhami"
    }
  },
  {
    "name": "JJ47",
    "slug": "jj47",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1SlrUQlFRfExXSCkHsQgBc",
    "photo": "/media/artists/jj47",
    "featured": false,
    "credit": null,
    "video": {
      "id": "sH3ceULPQ60",
      "title": "FAST LANE - JJ47 x TALHAH YUNUS (Prod. @umairmusicxx )",
      "channel": "JJ47"
    },
    "bio": null
  },
  {
    "name": "Josh The Band",
    "slug": "josh-the-band",
    "genres": [
      "Singer"
    ],
    "spotifyId": "3bZPukLEVZlmVmNI2zkbLU",
    "photo": "/media/artists/josh-the-band",
    "featured": false,
    "credit": null,
    "video": {
      "id": "DeT435MTSI0",
      "title": "JoSH FULL performance at \"The Muzik\" Awards",
      "channel": "JoSH the BaND"
    },
    "bio": null
  },
  {
    "name": "Junaid Bashir",
    "slug": "junaid-bashir",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5LjIrV2myp40iKTOYOBcVa",
    "photo": "/media/artists/junaid-bashir",
    "featured": false,
    "credit": null,
    "video": {
      "id": "yuq18VglSXg",
      "title": "Zaatan",
      "channel": "Junaid Bashir"
    },
    "bio": null
  },
  {
    "name": "Kaifi Khalil",
    "slug": "kaifi-khalil",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "1n9EM0Y4A89vuRiA93gSS9",
    "photo": "/media/artists/kaifi-khalil",
    "featured": false,
    "credit": null,
    "video": {
      "id": "KA4APfVz5I8",
      "title": "Kaifi Khalil - Mansoob [Official Music Video]",
      "channel": "Kaifi Khalil"
    },
    "bio": {
      "text": "Kaifi Khalil is a Pakistani singer-songwriter and composer based in Karachi. He rose to prominence in 2022 after his debut in Coke Studio's Balochi song \"Kana Yaari\".",
      "source": "https://en.wikipedia.org/wiki/Kaifi_Khalil"
    }
  },
  {
    "name": "Maanu",
    "slug": "maanu",
    "genres": [
      "Pop & Rock",
      "Singer"
    ],
    "spotifyId": "3scNK8e4mqnP6Rb8a3lwZY",
    "photo": "/media/artists/maanu",
    "featured": false,
    "credit": null,
    "video": {
      "id": "a2iuJd5sUIs",
      "title": "Shabnam | Coke Studio Nu.WAV",
      "channel": "Maanu"
    },
    "bio": null
  },
  {
    "name": "Malkoo",
    "slug": "malkoo",
    "genres": [
      "Folk"
    ],
    "spotifyId": "4REBufIbnlzMMeKS3BeqSN",
    "photo": "/media/artists/malkoo",
    "featured": false,
    "credit": null,
    "video": {
      "id": "XCl5qCSmWMs",
      "title": "Wedding Sehra | Malkoo | Official Music Video | Punjabi Song | Malkoo Studio",
      "channel": "Malkoo Studio"
    },
    "bio": {
      "text": "Malkoo born as Muhammad Ashraf Malik on 27 May 1974 in Sargodha is a Pakistani pop, Punjabi bhangra and folk singer and composer. Malkoo has sung songs in Punjabi language, Pashto language and Saraiki languages and the songs are in folk, pop music and bhangra genre.",
      "source": "https://en.wikipedia.org/wiki/Malkoo"
    }
  },
  {
    "name": "Manj Musik",
    "slug": "manj-musik",
    "genres": [
      "Singer"
    ],
    "spotifyId": "7IVzXMMN7fFi7PXxPhXcAB",
    "photo": "/media/artists/manj-musik",
    "featured": false,
    "credit": null,
    "video": {
      "id": "uKto5SN-pmE",
      "title": "KANGNA | Manj Musik X Ushna Shah",
      "channel": "Manj Musik RDB"
    },
    "bio": {
      "text": "Manjeet Singh Ral, better known by his stage-name Manj Musik, is a British Indian composer, singer and Filmi scorer. He was one of the music composer for the bhangra music group RDB, which was formed with his two brothers Surjeet Singh and Kuldeep Ral in 2001.",
      "source": "https://en.wikipedia.org/wiki/Manj_Musik"
    }
  },
  {
    "name": "Meesha Shafi",
    "slug": "meesha-shafi",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "6gWwKC0laX7pTPjNgrwvQR",
    "photo": "/media/artists/meesha-shafi",
    "featured": false,
    "credit": null,
    "video": {
      "id": "tLy5PxpBoa8",
      "title": "Meesha Shafi, Talhah Yunus - Paisa Bolay | Prod. by Abdullah Siddiqui (Official Video)",
      "channel": "Meesha Shafi and Talhah Yunus"
    },
    "bio": {
      "text": "Meesha Shafi is a Pakistani-born Canadian singer, actress and model. She made her film debut with a supporting role in the 2013 Mira Nair film The Reluctant Fundamentalist.",
      "source": "https://en.wikipedia.org/wiki/Meesha_Shafi"
    }
  },
  {
    "name": "Mustafa Zahid",
    "slug": "mustafa-zahid",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "71oGOxg5ez52Hh1Ye41A98",
    "photo": "/media/artists/mustafa-zahid",
    "featured": false,
    "credit": null,
    "video": {
      "id": "aEeUuH0tyoA",
      "title": "Saiyaara x Kaisay Jiyein | Mustafa Zahid",
      "channel": "Mustafa Zahid"
    },
    "bio": {
      "text": "Mustafa Zahid is a Pakistani music composer and singer-songwriter who gained success with his 2007 singles \"Toh Phir Aao\" and \"Tera Mera Rishta.\" He has sung several hit songs for Bollywood films and is also the lead vocalist of Roxen, a rock band formed in 2004.",
      "source": "https://en.wikipedia.org/wiki/Mustafa_Zahid"
    }
  },
  {
    "name": "Nadeem Abbas",
    "slug": "nadeem-abbas",
    "genres": [
      "Folk"
    ],
    "spotifyId": "61ybkvnsZdHsy2vQJI5KXd",
    "photo": "/media/artists/nadeem-abbas",
    "featured": false,
    "credit": null,
    "video": {
      "id": "zqaCbF7YnDo",
      "title": "MULL VIKDA SAJAN | JIND VAICH KE |NADEEM ABBAS LONAY WALA | VIDEO",
      "channel": "Nadeem Abbas Lonay Wala "
    },
    "bio": null
  },
  {
    "name": "Naseebo Lal",
    "slug": "naseebo-lal",
    "genres": [
      "Folk"
    ],
    "spotifyId": "4sAweKU7CjDZ1bUEb6VF6a",
    "photo": "/media/artists/naseebo-lal",
    "featured": false,
    "credit": null,
    "video": {
      "id": "M1GoZroqyGg",
      "title": "Paiyan Choorian Main Aj Satrangian",
      "channel": "Naseebo Lal Official"
    },
    "bio": {
      "text": "Naseebo Lal is a Pakistani folk singer who sings primarily in Punjabi, Urdu and Marwari languages. She performed in traditional Pakistani stage shows.",
      "source": "https://en.wikipedia.org/wiki/Naseebo_Lal"
    }
  },
  {
    "name": "Natasha Baig",
    "slug": "natasha-baig",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2R8t8JuhekewFBqE8OhBq8",
    "photo": "/media/artists/natasha-baig",
    "featured": false,
    "credit": null,
    "video": {
      "id": "oUTy3686Zgg",
      "title": "Pak Cheen Dosti | Natasha Baig x Lay Zhang (Official Music Video 2026) 巴中友谊 | 娜塔莎·贝格 x 张艺兴",
      "channel": "Natasha Baig"
    },
    "bio": {
      "text": "Natasha Baig, also spelled Nata-sha Baig, is a Pakistani singer-songwriter from Hunza Valley. She sings in various genres including Sufi rock and had her latest hit with the Burushaski language song \"Ya Maula\" in collaboration with the designer Yousuf B. Qureshi.",
      "source": "https://en.wikipedia.org/wiki/Natasha_Baig"
    }
  },
  {
    "name": "Nimra Mehra",
    "slug": "nimra-mehra",
    "genres": [
      "Singer"
    ],
    "spotifyId": "54CllblgtvRRY3etlxRSq2",
    "photo": "/media/artists/nimra-mehra",
    "featured": false,
    "credit": null,
    "video": {
      "id": "gQUTLrP_2tA",
      "title": "Mahiya Ve (Hawa Warga)",
      "channel": "Nimra Mehra "
    },
    "bio": null
  },
  {
    "name": "Nooran Lal",
    "slug": "nooran-lal",
    "genres": [
      "Folk"
    ],
    "spotifyId": "4lVOolRQDokojhzCYM133w",
    "photo": "/media/artists/nooran-lal",
    "featured": false,
    "credit": null,
    "video": {
      "id": "gvQTriqW-40",
      "title": "Pehli Waar || Nooran Lal || Ft Sameer Hussain || New Song 2025 || Piyar Hoya Si || #Song",
      "channel": "Nooran Lal"
    },
    "bio": null
  },
  {
    "name": "Qurat Ul Ain Balouch",
    "slug": "qurat-ul-ain-balouch",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5r3gdJkUB4oAcnuIGXEB7q",
    "photo": "/media/artists/qurat-ul-ain-balouch",
    "featured": false,
    "credit": null,
    "video": {
      "id": "Z5RXFiyEgwY",
      "title": "Humsafar Live X Quratulain Balouch X Dubai Expo 2020",
      "channel": "Quratulain Balouch"
    },
    "bio": {
      "text": "Quratulain Balouch is a Pakistani American singer-songwriter. Also known as QB or the Humsafar Girl, she became popular for her title track \"Woh Humsafar Tha\" in Hum TV's serial Humsafar.",
      "source": "https://en.wikipedia.org/wiki/Quratulain_Balouch"
    }
  },
  {
    "name": "Raafay Israr",
    "slug": "raafay-israr",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "53CSmkUOcrOUOwaDW0Eh57",
    "photo": "/media/artists/raafay-israr",
    "featured": false,
    "credit": null,
    "video": {
      "id": "mUhNZo_MjUU",
      "title": "Channa Mereya I Kabira Mashup I Raafay Israr  I Live",
      "channel": "Raafay Israr"
    },
    "bio": null
  },
  {
    "name": "Rohail Hyatt",
    "slug": "rohail-hyatt",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2coWJ1vqnp7z8eh0Vd5gPl",
    "photo": "/media/artists/rohail-hyatt",
    "featured": false,
    "credit": {
      "author": "Wikimedia Commons",
      "license": "PD",
      "url": "https://en.wikipedia.org/wiki/File:Rohail_Hyatt.jpg"
    },
    "video": {
      "id": "u3F7kcLrGvA",
      "title": "Daanah Pah Daanah | Akhtar Chanal Zahri & Komal Rizvi | Season 4 | Coke Studio  |@RohailHyattMusic",
      "channel": "Rohail Hyatt"
    },
    "bio": {
      "text": "Rohail Hyatt is a Pakistani record producer, keyboardist, and composer. As a record producer, Hyatt is largely credited with pioneering Pakistani pop rock music by incorporating western rock and pop influences.",
      "source": "https://en.wikipedia.org/wiki/Rohail_Hyatt"
    }
  },
  {
    "name": "Sahara UK",
    "slug": "sahara-uk",
    "genres": [
      "Singer"
    ],
    "spotifyId": "1ysPtPhNE4BVdkqowmlpjT",
    "photo": "/media/artists/sahara-uk",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": null
  },
  {
    "name": "Saira Naseem",
    "slug": "saira-naseem",
    "genres": [
      "Singer"
    ],
    "spotifyId": "78Z84MHmMmW0sha5mtd9HD",
    "photo": "/media/artists/saira-naseem",
    "featured": false,
    "credit": null,
    "video": {
      "id": "4sPhhJbEHkM",
      "title": "Ik Mein Hovan Ik Tu - Yaar Chan Warga",
      "channel": "Saira Naseem - Topic"
    },
    "bio": {
      "text": "Sahira Naseem is a Pakistani singer who also is a playback singer in the Lollywood films from the era of 1990s to the present. She has received 4 Best Playback Singer Nigar Awards.",
      "source": "https://en.wikipedia.org/wiki/Saira_Naseem"
    }
  },
  {
    "name": "Sajjad Ali",
    "slug": "sajjad-ali",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5THsb9SGB89ZN6mj7ZYVSD",
    "photo": "/media/artists/sajjad-ali",
    "featured": false,
    "credit": null,
    "video": {
      "id": "rGHJJjsGuUY",
      "title": "Sajjad Ali - Tasweer | Outdoor Mehfil",
      "channel": "Sajjad Ali"
    },
    "bio": {
      "text": "Sajjad Ali is a Pakistani semi-classical, pop and rock singer, poet, actor, film director as well as a film producer from Karachi, Pakistan.",
      "source": "https://en.wikipedia.org/wiki/Sajjad_Ali"
    }
  },
  {
    "name": "Samar Jafri",
    "slug": "samar-jafri",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "4UjFSd24FZluVytp1sk7qq",
    "photo": "/media/artists/samar-jafri",
    "featured": false,
    "credit": null,
    "video": {
      "id": "piyLXuSrDYo",
      "title": "Chalo Door Kahin (Official Video) - Samar Jafri",
      "channel": "Samar Jafri"
    },
    "bio": null
  },
  {
    "name": "Shahbaz Fayyaz",
    "slug": "shahbaz-fayyaz",
    "genres": [
      "Sufi & Qawwali"
    ],
    "spotifyId": "32ZsYcjNgE4B3YZ2fOATst",
    "photo": "/media/artists/shahbaz-fayyaz",
    "featured": false,
    "credit": null,
    "video": {
      "id": "FrLipAEXStU",
      "title": "Hanju Akhian De Vehde Vich - Live Qawwali - Shahbaz Fayyaz Qawwal",
      "channel": "Shahbaz Fayyaz Qawwal"
    },
    "bio": null
  },
  {
    "name": "Shazia Manzoor",
    "slug": "shazia-manzoor",
    "genres": [
      "Folk",
      "Singer"
    ],
    "spotifyId": "5k8TaNhru2hLU3PRDGNS2S",
    "photo": "/media/artists/shazia-manzoor",
    "featured": false,
    "credit": null,
    "video": {
      "id": "hyIA-jQRqYo",
      "title": "Akhan Jago Mithi",
      "channel": "Shazia Manzoor - Topic"
    },
    "bio": {
      "text": "Shazia Manzoor is a Pakistani playback and folk singer. She is known for her song, \"Chann Meray Makhna\".",
      "source": "https://en.wikipedia.org/wiki/Shazia_Manzoor"
    }
  },
  {
    "name": "Shehzad Roy",
    "slug": "shehzad-roy",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2IoNBHUOfnf7hsUwBKr6l4",
    "photo": "/media/artists/shehzad-roy",
    "featured": false,
    "credit": null,
    "video": {
      "id": "L6Ki4kkIQrQ",
      "title": "Late Ho Gaye (feat. Students Of Zindagi Trust Schools & In Partnership with PTCL)",
      "channel": "Shehzad Roy"
    },
    "bio": {
      "text": "Shehzad Roy is a Pakistani singer-songwriter, guitarist, activist, social worker, producer and humanitarian. He started his singing career in 1995 and has recorded six albums since.",
      "source": "https://en.wikipedia.org/wiki/Shehzad_Roy"
    }
  },
  {
    "name": "Strings",
    "slug": "strings",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "2fizRsm6KDWZvysU00yZrX",
    "photo": "/media/artists/strings",
    "featured": false,
    "credit": null,
    "video": {
      "id": "NgEQL8UOAG4",
      "title": "Duur | Strings | 2000 | Duur | (Official Video)",
      "channel": "Stringsonline"
    },
    "bio": {
      "text": "Strings was a Pakistani pop/rock band composed of two members, plus four live band members from Karachi, Pakistan. The band was initially formed by four college students—Bilal Maqsood, Faisal Kapadia, Rafiq Wazir Ali and Kareem Bashir Bhoy—in 1988.",
      "source": "https://en.wikipedia.org/wiki/Strings_%28band%29"
    }
  },
  {
    "name": "Surj RDB",
    "slug": "surj-rdb",
    "genres": [
      "Singer"
    ],
    "spotifyId": "5lKmGLMRNrnC5fsinp7ZIG",
    "photo": "/media/artists/surj-rdb",
    "featured": false,
    "credit": null,
    "video": {
      "id": "nFLeZgLp3RI",
      "title": "Surj RDB | Live Performance at CGC Landran | Sardar Ji",
      "channel": "RDB"
    },
    "bio": null
  },
  {
    "name": "Taha G",
    "slug": "taha-g",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "4sqyi6AnMdNtF5H0UD1Nv5",
    "photo": "/media/artists/taha-g",
    "featured": false,
    "credit": null,
    "video": null,
    "bio": null
  },
  {
    "name": "Umair Jaswal",
    "slug": "umair-jaswal",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "4eGTCbD3UlgIF479AuXp5u",
    "photo": "/media/artists/umair-jaswal",
    "featured": false,
    "credit": null,
    "video": {
      "id": "YahQn3RJMAg",
      "title": "Coke Studio Season 9| Khaki Banda| Ahmed Jahanzeb & Umair Jaswal",
      "channel": "Coke Studio Pakistan"
    },
    "bio": {
      "text": "Umair Jaswal is a Pakistani actor, singer-songwriter and music producer from Islamabad. He was also lead vocalist of the rock band Qayaas.",
      "source": "https://en.wikipedia.org/wiki/Umair_Jaswal"
    }
  },
  {
    "name": "Yashal Shahid",
    "slug": "yashal-shahid",
    "genres": [
      "Singer"
    ],
    "spotifyId": "3ILK3wZ5nqQr7O79aF8G53",
    "photo": "/media/artists/yashal-shahid",
    "featured": false,
    "credit": null,
    "video": {
      "id": "wzAUeSyxqF0",
      "title": "Sajna",
      "channel": "Yashal Shahid"
    },
    "bio": null
  },
  {
    "name": "Young Stunners",
    "slug": "young-stunners",
    "genres": [
      "Pop & Rock"
    ],
    "spotifyId": "01PyusFVbXgoD5Kl1mR8CC",
    "photo": "/media/artists/young-stunners",
    "featured": false,
    "credit": null,
    "video": {
      "id": "AS8F3np9laQ",
      "title": "DONT MIND - Young Stunners | Talhah Yunus | Talha Anjum | Rap Demon (Official Audio)",
      "channel": "Young Stunners"
    },
    "bio": {
      "text": "Young Stunners is a Karachi-based hip-hop duo formed in 2012 by Talha Anjum, Talhah Yunus and with the music production primarily handled by Jokhay and Umair.",
      "source": "https://en.wikipedia.org/wiki/Young_Stunners"
    }
  },
  {
    "name": "Zain Zohaib",
    "slug": "zain-zohaib",
    "genres": [
      "Singer"
    ],
    "spotifyId": "0M4wzwZKh9SSHkOXYNvQlP",
    "photo": "/media/artists/zain-zohaib",
    "featured": false,
    "credit": null,
    "video": {
      "id": "GWktOeabVrg",
      "title": "RANJHEYA VE | Live Qawwali at Zain Zohaib Live – Chapter 3",
      "channel": "Zain Zohaib"
    },
    "bio": null
  },
  {
    "name": "Zeb Bangash",
    "slug": "zeb-bangash",
    "genres": [
      "Singer"
    ],
    "spotifyId": "0QuAJhN4N4LgXtdU3yUS24",
    "photo": "/media/artists/zeb-bangash",
    "featured": false,
    "credit": null,
    "video": {
      "id": "Y75B8YjakwY",
      "title": "Zeb Bangash | Chan Kithan | Vehra Sessions",
      "channel": "Zeb Bangash"
    },
    "bio": {
      "text": "Zebunisa Bangash, better known as Zeb Bangash, is a Pakistani singer-songwriter from Lahore, Punjab celebrated for her soulful vocals, versatility, and contributions to the South Asian indie and mainstream music scenes. Her family originally comes from Khyber Pakhtunkhwa.",
      "source": "https://en.wikipedia.org/wiki/Zeb_Bangash"
    }
  }
]
