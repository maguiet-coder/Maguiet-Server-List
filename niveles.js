// Datos de la web. Se editan desde editar.html (solo con acceso al proyecto) o a mano.
// El PUESTO lo decide el ORDEN de la lista. Entre bloques va siempre una coma.
// Dificultades: Easy Demon, Medium Demon, Hard Demon, Insane Demon, Extreme Demon.
// Cada jugador de "leaderboard" es { "jugador": "Nombre", "fecha": "opcional" }.

const NIVELES = [
  {
    "nombre": "Auditory Breaker",
    "video": "https://www.youtube.com/watch?v=McaXulAUAek",
    "id": "51791710",
    "creador": "LazerBlitz",
    "puntos": 4084,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "WcropoliX",
    "video": "https://www.youtube.com/watch?v=kEUbS6X3BQI",
    "id": "22183448",
    "creador": "BlassCFB",
    "puntos": 3740,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Sakupen Hell",
    "video": "https://youtu.be/8kNzhz97mdA",
    "id": "23262780",
    "creador": "Trusta",
    "puntos": 3532,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "zZenyth"
      }
    ]
  },
  {
    "nombre": "Infinite Inversion",
    "video": "https://www.youtube.com/watch?v=6gvP5zfElrs",
    "id": "102807047",
    "creador": "fil",
    "puntos": 3528,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Tenth Circle",
    "video": "https://www.youtube.com/watch?v=sH78nDOyYyE",
    "id": "62592746",
    "creador": "DeniPol",
    "puntos": 3448,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Astrophobia",
    "video": "https://www.youtube.com/watch?v=Fe7mlL-F8Oo",
    "id": "94772024",
    "creador": "Jakalope",
    "puntos": 3348,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Azurite (royen)",
    "video": "https://www.youtube.com/watch?v=bN6HLttkcXc",
    "id": "59533451",
    "creador": "royen",
    "puntos": 3264,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Bloodbath",
    "video": "https://youtu.be/5UUFOB2CZfc",
    "id": "10565740",
    "creador": "Riot",
    "puntos": 3240,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "zZenyth"
      },
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Down Bass",
    "video": "https://www.youtube.com/watch?v=SSH1AIEs66A",
    "id": "8147005",
    "creador": "Exterys Valyrie",
    "puntos": 3152,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "aftermath",
    "video": "https://www.youtube.com/watch?v=4uhghY1yg-g",
    "id": "25610878",
    "creador": "Exenity",
    "puntos": 2600,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Cat Planet",
    "video": "https://www.youtube.com/watch?v=9UiQlAFdfVU",
    "id": "84766628",
    "creador": "icedcave",
    "puntos": 2548,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "sunburn",
    "video": "https://www.youtube.com/watch?v=TU3Clawj02s",
    "id": "73005068",
    "creador": "pocke",
    "puntos": 1988,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Convulsing Light",
    "video": "https://www.youtube.com/watch?v=LhvLMmFB16I",
    "id": "132904827",
    "creador": "Yerylik",
    "puntos": 1924,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "cerebral hemorrhage",
    "video": "https://www.youtube.com/watch?v=y2Z1m808O2Q",
    "id": "88853479",
    "creador": "NateFH",
    "puntos": 1848,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "In Circles",
    "video": "https://www.youtube.com/watch?v=os8v7iqaoXQ",
    "id": "119133802",
    "creador": "SomieStuff",
    "puntos": 1716,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Broken Signal",
    "video": "https://www.youtube.com/watch?v=ON1oDz0wTfc",
    "id": "69108628",
    "creador": "Grax",
    "puntos": 1588,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "conastinopla"
      },
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Our Fountain",
    "video": "https://www.youtube.com/watch?v=V9DPv9VlY_0",
    "id": "58023558",
    "creador": "LP44",
    "puntos": 1516,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Project alter",
    "video": "https://www.youtube.com/watch?v=U9nKJulKcmc",
    "id": "107641215",
    "creador": "soumpeixe",
    "puntos": 1324,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Crowd Control",
    "video": "https://www.youtube.com/watch?v=RhGxX3jGQDI",
    "id": "69491632",
    "creador": "Deadlox",
    "puntos": 1300,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "TROLLMACHINE",
    "video": "https://www.youtube.com/watch?v=mU6nDt7juac",
    "id": "84325817",
    "creador": "TROLLM4CHINE",
    "puntos": 1228,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "HyperSonic",
    "video": "https://www.youtube.com/watch?v=jp5gMCxP3HM",
    "id": "30219145",
    "creador": "ViPriN",
    "puntos": 1076,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Allegiance",
    "video": "https://youtu.be/DUIUHb4AKEs?si=BXM55_298uSDlaOT",
    "id": "20761188",
    "creador": "Nikroplays ",
    "puntos": 1060,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Redemption",
    "video": "https://www.youtube.com/watch?v=Ka3a3dxSmlk",
    "id": "66851981",
    "creador": "Zest",
    "puntos": 952,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Tung Tung Sahurcles",
    "video": "https://www.youtube.com/watch?v=tSKiPAQKa7M",
    "id": "146066774",
    "creador": "Arraegen",
    "puntos": 816,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Bangarang",
    "video": "https://www.youtube.com/watch?v=v6V3QShwAQk",
    "id": "112515547",
    "creador": "LP44",
    "puntos": 776,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "8o X",
    "video": "https://www.youtube.com/watch?v=mNXs3qxoSCM",
    "id": "39641092",
    "creador": "f3lixsram",
    "puntos": 736,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Nove Cerchi",
    "video": "https://www.youtube.com/watch?v=MeYapNh-K_k",
    "id": "96002712",
    "creador": "LudiumGD",
    "puntos": 680,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Cataclysm",
    "video": "https://www.youtube.com/watch?v=yyfmevpOpkQ",
    "id": "3979721",
    "creador": "GgB0y",
    "puntos": 608,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Azurite (Sillow)",
    "video": "https://www.youtube.com/watch?v=zO7DhN8sp2g",
    "id": "62214792",
    "creador": "Sillow",
    "puntos": 468,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "No Survivors",
    "video": "https://www.youtube.com/watch?v=bYlPLRCpCmE",
    "id": "132458573",
    "creador": "Fawxu",
    "puntos": 424,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "niwa",
    "video": "https://www.youtube.com/watch?v=8XuF9rjJ0Z8",
    "id": "87425029",
    "creador": "Teno",
    "puntos": 372,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Sweater Weather",
    "video": "https://www.youtube.com/watch?v=C2p8gdP3yus",
    "id": "81148582",
    "creador": "VelYT",
    "puntos": 240,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Acu",
    "video": "https://youtu.be/cb0pGNFLa-g",
    "id": "61079355",
    "creador": "neigefeu",
    "puntos": 232,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "zZenyth"
      }
    ]
  },
  {
    "nombre": "Through The Decay",
    "video": "https://www.youtube.com/watch?v=vH1sx4XLnHI",
    "id": "114933189",
    "creador": "spark",
    "puntos": 224,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      },
      {
        "jugador": "F4ED"
      }
    ]
  },
  {
    "nombre": "Precipitance",
    "video": "https://www.youtube.com/watch?v=MWUHH_j280Y",
    "id": "60197839",
    "creador": "Extravagon",
    "puntos": 220,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "rauchkammer",
    "video": "https://www.youtube.com/watch?v=Yls2tPTswsU",
    "id": "146399247",
    "creador": "Devilmine",
    "puntos": 212,
    "dificultad": "Extreme Demon",
    "leaderboard": [
      {
        "jugador": "LeXa [GD]"
      }
    ]
  },
  {
    "nombre": "Crazy ii",
    "video": "https://youtu.be/NvNLIokGVoI?si=voMGLB2Yg-gXtII6",
    "id": "47620786",
    "creador": "DavJT",
    "puntos": 190,
    "dificultad": "Insane Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Nine Circles",
    "video": "https://youtu.be/noczSLuiaUw?si=6RiQHeWNkveQcEza",
    "id": "4284013",
    "creador": "Zobros",
    "puntos": 180,
    "dificultad": "Hard Demon",
    "leaderboard": [
      {
        "jugador": "AXEL708"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Rip_IanOficial"
      },
      {
        "jugador": "Astral [GD]"
      }
    ]
  },
  {
    "nombre": "Ultimate MortalTerra",
    "video": "https://youtu.be/wmLmklrnO8I",
    "id": "140986997",
    "creador": "Maguiet",
    "puntos": 110,
    "dificultad": "Hard Demon",
    "leaderboard": [
      {
        "jugador": "Maguiet"
      }
    ]
  },
  {
    "nombre": "Crazy",
    "video": "https://youtu.be/staOXtQ0x4Q",
    "id": "40945673",
    "creador": "DavJT",
    "puntos": 90,
    "dificultad": "Hard Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Hell",
    "video": "https://youtu.be/gTtsrzNUJM8",
    "id": "25696351",
    "creador": "Serponge",
    "puntos": 65,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Sakupen Egg",
    "video": "https://youtu.be/Htie8z4XLR4",
    "id": "58002670",
    "creador": "Sivlol",
    "puntos": 60,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Mechanical Showdown",
    "video": "https://youtu.be/jTfLxbgexvc?si=0DRrMlVS54tXbpzk",
    "id": "27786218",
    "creador": "Tongii",
    "puntos": 58,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Noel Electra ",
    "video": "https://youtu.be/wxMfpaivBfg?",
    "id": "113409074",
    "creador": "Serponge",
    "puntos": 58,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Frosbite Meadow",
    "video": "https://youtu.be/_Gm7xjU792Q",
    "id": "87582121",
    "creador": "Cherry team ",
    "puntos": 58,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "B",
    "video": "https://youtu.be/ohKPqGxotao?si=576g5WnJ3NzL4S6q",
    "id": "34085027",
    "creador": "Motleyorc",
    "puntos": 55,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Shamyron"
      }
    ]
  },
  {
    "nombre": "Way of Darkness ",
    "video": "https://youtu.be/HlofO7OZTRU",
    "id": "553327",
    "creador": "IIINePtunEIII",
    "puntos": 55,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Ytos"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Skeletal Shenanigans ",
    "video": "https://youtu.be/mgzTHUKATqo",
    "id": "118609879",
    "creador": "YoReid",
    "puntos": 55,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      }
    ]
  },
  {
    "nombre": "Bloodbath Z ",
    "video": "https://youtu.be/L60crdA1hrc",
    "id": "21761387",
    "creador": "Zyzyx",
    "puntos": 54,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Electrodynamix v2",
    "video": "https://youtu.be/LO6_3xeI-BA?si=IbKX_WU3KRiYcDFZ",
    "id": "839175",
    "creador": "iiiNePtunEiii",
    "puntos": 54,
    "dificultad": "Medium Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Bioluminescence",
    "video": "https://youtu.be/eJvjpBpXw24?si=9V345hB54KLjSf2t",
    "id": "152397804",
    "creador": "Maguiet",
    "puntos": 53,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "zZenyth"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Christmas Is Here",
    "video": "https://youtu.be/T0Z8wQ2y9Cs",
    "id": "113127362",
    "creador": "BolYarB",
    "puntos": 50,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Impulse",
    "video": "https://www.youtube.com/watch?v=hMzQIllaUjI",
    "id": "393159",
    "creador": "MrCheeseTigrr",
    "puntos": 47,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Shamyron"
      }
    ]
  },
  {
    "nombre": "Noting",
    "video": "https://youtu.be/DeSXTh06h40",
    "id": "68061608",
    "creador": "iriswolfx.",
    "puntos": 35,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Shiver",
    "video": "https://youtu.be/TRcvzgpTMO8?si=cjeIVIpm3SEUruJx",
    "id": "56210242",
    "creador": "SpKale",
    "puntos": 45,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      },
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "Astral [GD]"
      }
    ]
  },
  {
    "nombre": "iS",
    "video": "https://www.youtube.com/watch?v=PF1n77uwi7g",
    "id": "65765662",
    "creador": "Grenate",
    "puntos": 43,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Problematic",
    "video": "https://youtu.be/N18tn6vfyGg",
    "id": "7116121",
    "creador": "Dhafin",
    "puntos": 40,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Anexy_QEPD"
      }
    ]
  },
  {
    "nombre": "Chromatique",
    "video": "https://youtu.be/5EkJjLDpW2M?si=YNHVGCqhH6gdjJrO",
    "id": "105383537",
    "creador": "StyphonTV ",
    "puntos": 40,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "iSpyWithMyLittleEye",
    "video": "https://youtu.be/Ow7nDnZTbDw?si=sZwpqKisu6eFdejC",
    "id": "89886591",
    "creador": "Voxicat",
    "puntos": 40,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "Rip_IanOficial"
      },
      {
        "jugador": "Astral [GD]"
      }
    ]
  },
  {
    "nombre": "PHJORK ",
    "video": "https://youtu.be/3Kle1U8xEfk",
    "id": "56587109",
    "creador": "Cerufiffy ",
    "puntos": 35,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Anexy_QEPD"
      }
    ]
  },
  {
    "nombre": "Blue Hell",
    "video": "https://youtu.be/UX-PzYOaNjc?si=39HQ3JlXRHlm2nzb",
    "id": "11317271",
    "creador": "LaZye",
    "puntos": 37,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Change of scene",
    "video": "https://youtu.be/alafxkFTprU",
    "id": "90475473",
    "creador": "Bli",
    "puntos": 35,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "Rip_IanOficial"
      },
      {
        "jugador": "Astral [GD]"
      }
    ]
  },
  {
    "nombre": "Xstep v2",
    "video": "https://www.youtube.com/watch?v=j9Q0pTULhF8",
    "id": "341613",
    "creador": "IIINePtunEIII",
    "puntos": 35,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Shamyron"
      }
    ]
  },
  {
    "nombre": "Demon Mixed",
    "video": "https://www.youtube.com/watch?v=DnuDa_tktnY",
    "id": "566659",
    "creador": "RealOggY",
    "puntos": 33,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Shamyron"
      }
    ]
  },
  {
    "nombre": "Platinum Adventure",
    "video": "https://youtu.be/DWGGjNnU5CA?si=hM0CAOyWZdleN9ew",
    "id": "5904109",
    "creador": "Jerry4",
    "puntos": 30,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Shamyron"
      }
    ]
  },
  {
    "nombre": "Retro Circles",
    "video": "https://youtu.be/yVxKTQPzyus?si=2oU6gtG1Gr-jVpvqhttps://youtu.be/yVxKTQPzyus?si=2oU6gtG1Gr-jVpvq",
    "id": "14000484",
    "creador": "Nacho21",
    "puntos": 27,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "Speed of Light",
    "video": "https://www.youtube.com/watch?v=bQPG5-aCVw0",
    "id": "5098465",
    "creador": "TheRealSalad",
    "puntos": 25,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      }
    ]
  },
  {
    "nombre": "The Lightning Road",
    "video": "https://youtu.be/smwunc7UiHk?si=fNBK7wVMjimQ7RV8",
    "id": "55520",
    "creador": "Timeless Real",
    "puntos": 23,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "The Nightmare",
    "video": "https://youtu.be/i0dlZgqA8ds?si=zPd3FERdKPVGcLMO",
    "id": "13519",
    "creador": "Jax",
    "puntos": 20,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Shamyron"
      },
      {
        "jugador": "Rip_IanOficial"
      },
      {
        "jugador": "Astral [GD]"
      }
    ]
  },
  {
    "nombre": "Deadlocked",
    "video": "https://youtu.be/DXB4WXd8i-0?si=2GhOIyZcT9YFbfY8",
    "id": "None",
    "creador": "RobTop",
    "puntos": 17,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Astral [GD]"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Theory of everything 2",
    "video": "https://youtu.be/1YI4oUUiV80?si=8xRYvK-7Bszzogsv",
    "id": "None",
    "creador": "RobTop",
    "puntos": 15,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  },
  {
    "nombre": "Clubstep",
    "video": "https://youtu.be/VInQkeec188?si=LHSS5O8zU0z81KHY",
    "id": "None",
    "creador": "RobTop",
    "puntos": 13,
    "dificultad": "Easy Demon",
    "leaderboard": [
      {
        "jugador": "Aiman89"
      },
      {
        "jugador": "YtNeux"
      },
      {
        "jugador": "Maguiet"
      },
      {
        "jugador": "Anexy_QEPD"
      },
      {
        "jugador": "Rip_IanOficial"
      }
    ]
  }
];

// PACKS: quien completa TODOS los niveles antes de fechaFin gana sus puntos extra.
// fechaFin (opcional): YYYY-MM-DD, último día incluido. completadosAntesDeCaducar conserva bonus ya obtenidos.
const PACKS = [
  {
    "nombre": "Maguiet Pack",
    "puntos": 100,
    "niveles": [
      "Ultimate MortalTerra",
      "Bioluminescence"
    ],
    "icono": "🐸",
    "tipo": "eterno"
  },
  {
    "nombre": "RobTop Pack",
    "puntos": 75,
    "niveles": [
      "Clubstep",
      "Theory of everything 2",
      "Deadlocked"
    ],
    "icono": "🎮",
    "tipo": "eterno"
  },
  {
    "nombre": "Beginner Pack",
    "puntos": 125,
    "niveles": [
      "The Nightmare",
      "The Lightning Road",
      "Platinum Adventure",
      "iSpyWithMyLittleEye",
      "iS"
    ],
    "icono": "🌱",
    "tipo": "eterno"
  },
  {
    "nombre": "Apocalyptic Trilogy",
    "puntos": 200,
    "niveles": [
      "Bloodbath",
      "aftermath",
      "Cataclysm"
    ],
    "icono": "🌋",
    "tipo": "eterno"
  },
  {
    "nombre": "Christmas Pack",
    "puntos": 75,
    "niveles": [
      "Frosbite Meadow",
      "Christmas Is Here",
      "Noel Electra "
    ],
    "fechaFin": "2027-01-10",
    "completadosAntesDeCaducar": [
      "YtNeux"
    ],
    "icono": "🎄",
    "tipo": "temporada",
    "destacado": true
  }
];
