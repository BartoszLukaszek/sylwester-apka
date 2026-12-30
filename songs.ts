import type { Song } from './shared/types.ts'

/*
  LISTA PIOSENEK
  ==============

  Jak dodać piosenkę:
  1. Skopiuj cały blok od { do }, razem z przecinkiem na końcu.
  2. Wklej go niżej, przed zamykającym nawiasem ].
  3. Podmień dane:

     url      link z YouTube (zwykły, skrócony youtu.be albo z YouTube Music)
     title    tytuł
     artist   wykonawca
     startAt  od której sekundy zacząć, np. 45. Nieobowiązkowe: bez tej linijki
              piosenka gra od początku.

  Na co uważać:
  - Piosenki grają w takiej kolejności, w jakiej są tutaj zapisane.
  - Teksty muszą być w apostrofach: 'Dancing Queen'.
  - Gdy w tytule jest apostrof, użyj cudzysłowu: "Don't Stop Me Now".
  - Po każdej linijce i po każdym bloku musi być przecinek.
  - Po zapisaniu pliku serwer sprawdzi listę i wypisze błędy w terminalu.
*/

export const songs: Song[] = [
  {
    "url": "https://www.youtube.com/watch?v=m22QUiIVmFw",
    "title": "Piję wódę i słucham Ich Troje",
    "artist": "Kukon"
  },
  {
    "url": "https://www.youtube.com/watch?v=mHPGwzB7kR8",
    "title": "I Took A Pill In Remiza",
    "artist": "Deemz feat. GOMBAO 33"
  },
  {
    "url": "https://www.youtube.com/watch?v=SA9qufVSf0A",
    "title": "1000 m",
    "artist": "Dwa Sławy"
  },
  {
    "url": "https://www.youtube.com/watch?v=B0SzkRpdOT8",
    "title": "Ona Ma Styl",
    "artist": "Cypis & Prisoners Show"
  },
  {
    "url": "https://www.youtube.com/watch?v=Y1fnbK57JHw",
    "title": "WAVY (LEJ MI BBY)",
    "artist": "Tax Free & Maja Janowska"
  },
  {
    "url": "https://www.youtube.com/watch?v=awIcYaClQ94",
    "title": "POLSKA VIXA",
    "artist": "Kizo feat. Diiya, MIÜ"
  },
  {
    "url": "https://www.youtube.com/watch?v=8s69OC0Hn4Y",
    "title": "Belly Dance ale to CALIENTE",
    "artist": "bitc0in"
  },
  {
    "url": "https://www.youtube.com/watch?v=sPB_Qpu4-vg",
    "title": "RMB (Ring My Bell) - Polish Remix",
    "artist": "Aitch feat. Mata"
  },
  {
    "url": "https://www.youtube.com/watch?v=eKKw8dhwqMY",
    "title": "FREAK x BUJAJ SIE",
    "artist": "EsteeLABEL"
  },
  {
    "url": "https://www.youtube.com/watch?v=urHQSIAKK8c",
    "title": "Pach Pach",
    "artist": "Majki x Major SPZ"
  },
  {
    "url": "https://www.youtube.com/watch?v=lSQ37b9SDxE",
    "title": "Napalona",
    "artist": "SxK & David Tango"
  },
  {
    "url": "https://www.youtube.com/watch?v=pImrABc4s58",
    "title": "Język ciała",
    "artist": "Tymek feat. Big Scythe"
  },
  {
    "url": "https://www.youtube.com/watch?v=uFueCwziQE4",
    "title": "Gubię kroki",
    "artist": "White 2115"
  },
  {
    "url": "https://www.youtube.com/watch?v=PvQRpV1-ZhY",
    "title": "Solo",
    "artist": "Blanka"
  },
  {
    "url": "https://www.youtube.com/watch?v=gBtbTl8r18U",
    "title": "KAMIKAZE",
    "artist": "Mata feat. Skolim, Khaid"
  },
  {
    "url": "https://www.youtube.com/watch?v=xmKRSJamquM",
    "title": "Z Lewa Do Prawa",
    "artist": "NOWATOR"
  },
  {
    "url": "https://www.youtube.com/watch?v=r9n2gj0cCo4",
    "title": "Erotyczne Pif-Paf",
    "artist": "Figo & Samogony"
  },
  {
    "url": "https://www.youtube.com/watch?v=ltZ-tFy1ud0",
    "title": "Toksyna",
    "artist": "Kwestia 07"
  },
  {
    "url": "https://www.youtube.com/watch?v=MdF72GqEJkI",
    "title": "Cara Mia",
    "artist": "Blanka"
  },
  {
    "url": "https://www.youtube.com/watch?v=ZnwVvAf_x_8",
    "title": "Po Piątku Sobota",
    "artist": "Cypis, Chwytak & Kaczmi"
  },
  {
    "url": "https://www.youtube.com/watch?v=_OCOLu6c7LE",
    "title": "Wakacje",
    "artist": "MiłyPan"
  },
  {
    "url": "https://www.youtube.com/watch?v=-6KuSa0zgaA",
    "title": "Wyglądasz idealnie",
    "artist": "Skolim"
  },
  {
    "url": "https://www.youtube.com/watch?v=ZiDpeyGfahg",
    "title": "Palermo",
    "artist": "Skolim"
  },
  {
    "url": "https://www.youtube.com/watch?v=HNznlRJZRXw",
    "title": "Wejdę wyjdę",
    "artist": "Skolim"
  },
  {
    "url": "https://www.youtube.com/watch?v=BE_jmKpYW7o",
    "title": "Tańczyć chcę",
    "artist": "Long & Junior"
  },
  {
    "url": "https://www.youtube.com/watch?v=SXiSVQZLje8",
    "title": "Side To Side",
    "artist": "Ariana Grande feat. Nicki Minaj"
  },
  {
    "url": "https://www.youtube.com/watch?v=MQXLpSl26q4",
    "title": "Instruction",
    "artist": "Jax Jones feat. Demi Lovato, Stefflon Don"
  },
  {
    "url": "https://www.youtube.com/watch?v=DUT5rEU6pqM",
    "title": "Hips Don't Lie",
    "artist": "Shakira feat. Wyclef Jean"
  },
  {
    "url": "https://www.youtube.com/watch?v=TUVcZfQe-Kw",
    "title": "Levitating",
    "artist": "Dua Lipa feat. DaBaby"
  },
  {
    "url": "https://www.youtube.com/watch?v=t4H_Zoh7G5A",
    "title": "On The Floor",
    "artist": "Jennifer Lopez feat. Pitbull"
  },
  {
    "url": "https://www.youtube.com/watch?v=oEauWw9ZGrA",
    "title": "Pon de Replay",
    "artist": "Rihanna"
  },
  {
    "url": "https://www.youtube.com/watch?v=ViwtNLUqkMY",
    "title": "Crazy In Love",
    "artist": "Beyoncé feat. JAY-Z"
  },
  {
    "url": "https://www.youtube.com/watch?v=o3mP3mJDL2k",
    "title": "Can't Remember to Forget You",
    "artist": "Shakira feat. Rihanna"
  },
  {
    "url": "https://www.youtube.com/watch?v=suAR1PYFNYA",
    "title": "Houdini",
    "artist": "Dua Lipa"
  },
  {
    "url": "https://www.youtube.com/watch?v=ZjBZ8MUnB0E",
    "title": "Training Season",
    "artist": "Dua Lipa"
  },
  {
    "url": "https://www.youtube.com/watch?v=Q91hydQRGyM",
    "title": "Let's Get Loud",
    "artist": "Jennifer Lopez"
  },
  {
    "url": "https://www.youtube.com/watch?v=oRdxUFDoQe0",
    "title": "Beat It",
    "artist": "Michael Jackson"
  },
  {
    "url": "https://www.youtube.com/watch?v=HgzGwKwLmgM",
    "title": "Don't Stop Me Now",
    "artist": "Queen"
  },
  {
    "url": "https://www.youtube.com/watch?v=HMqgVXSvwGo",
    "title": "Fireball",
    "artist": "Pitbull feat. John Ryan"
  },
  {
    "url": "https://www.youtube.com/watch?v=sFvENQBc-F8",
    "title": "Smooth Criminal",
    "artist": "Michael Jackson"
  },
  {
    "url": "https://www.youtube.com/watch?v=Zi_XLOBDo_Y",
    "title": "Billie Jean",
    "artist": "Michael Jackson"
  },
  {
    "url": "https://www.youtube.com/watch?v=yd8jh9QYfEs",
    "title": "Don't Stop The Music",
    "artist": "Rihanna"
  },
  {
    "url": "https://www.youtube.com/watch?v=i0vFid2tKbI",
    "title": "Don't Stop the Party",
    "artist": "Pitbull feat. TJR"
  },
  {
    "url": "https://www.youtube.com/watch?v=EgT_us6AsDg",
    "title": "Love You Like A Love Song",
    "artist": "Selena Gomez & The Scene"
  },
  {
    "url": "https://www.youtube.com/watch?v=uW68XCr2tW0",
    "title": "Temperature",
    "artist": "Sean Paul (Elliott Kay Remix)"
  },
  {
    "url": "https://www.youtube.com/watch?v=74awmTEOSOs",
    "title": "VOGUE",
    "artist": "Bedoes & Lanek"
  },
  {
    "url": "https://www.youtube.com/watch?v=ztygmWtWCjQ",
    "title": "Run This Town",
    "artist": "JAY-Z feat. Rihanna, Kanye West"
  },
  {
    "url": "https://www.youtube.com/watch?v=Sug433bP-mw",
    "title": "Impreza",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=MTHvecw7NZ4",
    "title": "COWABONGA",
    "artist": "Żabson"
  },
  {
    "url": "https://www.youtube.com/watch?v=AtaGspLbs6M",
    "title": "CHA CHA",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=30teAlsWsGU",
    "title": "Lady Gaga (zejdź w dół)",
    "artist": "White 2115"
  },
  {
    "url": "https://www.youtube.com/watch?v=tDcUgQ5J928",
    "title": "Różowe Diamenty",
    "artist": "Young Leosia"
  },
  {
    "url": "https://www.youtube.com/watch?v=u3EHCi_4n58",
    "title": "A nie pamiętasz jak?",
    "artist": "SB Maffija"
  },
  {
    "url": "https://www.youtube.com/watch?v=YoA3497UQeY",
    "title": "Wehikuł Czasu - To Byłby Cud",
    "artist": "Dżem"
  },
  {
    "url": "https://www.youtube.com/watch?v=aD0hAJKWv88",
    "title": "PALMA DE MALLORCA",
    "artist": "Mata, Żabson"
  },
  {
    "url": "https://www.youtube.com/watch?v=U2waT9TxPU0",
    "title": "Low",
    "artist": "Flo Rida feat. T-Pain"
  },
  {
    "url": "https://www.youtube.com/watch?v=jn6ZnlgfnO4",
    "title": "dopóki się nie znüdzisz",
    "artist": "MIÜ feat. Zalia"
  },
  {
    "url": "https://www.youtube.com/watch?v=bESGLojNYSo",
    "title": "Poker Face",
    "artist": "Lady Gaga"
  },
  {
    "url": "https://www.youtube.com/watch?v=rPSXipbz1gI",
    "title": "ZA KOGO MNIE MASZ?",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=ofEt_7sxr4I",
    "title": "SKANDAL",
    "artist": "Sentino"
  },
  {
    "url": "https://www.youtube.com/watch?v=m3tLCwv1MNI",
    "title": "@",
    "artist": "chillwagon"
  },
  {
    "url": "https://www.youtube.com/watch?v=frDdGgbabiY",
    "title": "FREAKY",
    "artist": "Fagata x Mata"
  },
  {
    "url": "https://www.youtube.com/watch?v=CvBfHwUxHIk",
    "title": "Umbrella",
    "artist": "Rihanna feat. JAY-Z"
  },
  {
    "url": "https://www.youtube.com/watch?v=oZbo4l0BvwQ",
    "title": "DMT",
    "artist": "Żabson"
  },
  {
    "url": "https://www.youtube.com/watch?v=pWMmGSvokJ8",
    "title": "Tango",
    "artist": "Mata"
  },
  {
    "url": "https://www.youtube.com/watch?v=ckG3-r50S1Q",
    "title": "Rockstar",
    "artist": "White 2115"
  },
  {
    "url": "https://www.youtube.com/watch?v=tONC33XYxfk",
    "title": "Do Tańca",
    "artist": "Malik Montana x Żabson"
  },
  {
    "url": "https://www.youtube.com/watch?v=IFAF3NYM_KI",
    "title": "BUBBLETEA",
    "artist": "Quebonafide feat. Daria Zawiałow"
  },
  {
    "url": "https://www.youtube.com/watch?v=mRTYVIH6h0o",
    "title": "MIASTO 24H",
    "artist": "Kizo"
  },
  {
    "url": "https://www.youtube.com/watch?v=bTXJQ5ql5Fw",
    "title": "Time of Our Lives",
    "artist": "Pitbull, Ne-Yo"
  },
  {
    "url": "https://www.youtube.com/watch?v=csGo9-sPVRY",
    "title": "Zawsze tam gdzie Ty",
    "artist": "Lady Pank"
  },
  {
    "url": "https://www.youtube.com/watch?v=OLuWHr6-0YQ",
    "title": "I Cry",
    "artist": "Flo Rida"
  },
  {
    "url": "https://www.youtube.com/watch?v=hGbPZEvq4Xw",
    "title": "Mieli",
    "artist": "Malik Montana"
  },
  {
    "url": "https://www.youtube.com/watch?v=QGJuMBdaqIw",
    "title": "Firework",
    "artist": "Katy Perry"
  },
  {
    "url": "https://www.youtube.com/watch?v=vqHZ5UNqPGc",
    "title": "Na Zejściu",
    "artist": "Cypis x Diho x Majki"
  },
  {
    "url": "https://www.youtube.com/watch?v=v9lNub9sQS0",
    "title": "Black Betty",
    "artist": "Ram Jam (Dan Absent Remix)"
  },
  {
    "url": "https://www.youtube.com/watch?v=Hy8kmNEo1i8",
    "title": "Scatman (Ski-Ba-Bop-Ba-Dop-Bop)",
    "artist": "Scatman John"
  },
  {
    "url": "https://www.youtube.com/watch?v=UEcpm4TvL-4",
    "title": "Róża i bez",
    "artist": "Andrzej Żarnecki"
  },
  {
    "url": "https://www.youtube.com/watch?v=y6120QOlsfU",
    "title": "Sandstorm",
    "artist": "Darude"
  },
  {
    "url": "https://www.youtube.com/watch?v=I_2D8Eo15wE",
    "title": "Black Betty",
    "artist": "Ram Jam"
  },
  {
    "url": "https://www.youtube.com/watch?v=lyuFLU2Zqz0",
    "title": "Moskau",
    "artist": "Dschinghis Khan"
  },
  {
    "url": "https://www.youtube.com/watch?v=fWs8HwDtddQ",
    "title": "Albański raj",
    "artist": "Gang Albanii"
  },
  {
    "url": "https://www.youtube.com/watch?v=tDJJi5ijAnM",
    "title": "Deszcze niespokojne",
    "artist": "Edmund Fetting"
  },
  {
    "url": "https://www.youtube.com/watch?v=0HtyF0jux2Q",
    "title": "Pump It Up",
    "artist": "Danzel"
  },
  {
    "url": "https://www.youtube.com/watch?v=uPULY6PIRZQ",
    "title": "SOBOTA WIECZÓR",
    "artist": "Young Leosia feat. Jacuś"
  },
  {
    "url": "https://www.youtube.com/watch?v=XJPAk9ctb-Q",
    "title": "UA",
    "artist": "ReTo"
  },
  {
    "url": "https://www.youtube.com/watch?v=Wu2PfjIghRQ",
    "title": "Marihuana",
    "artist": "Gang Albanii"
  },
  {
    "url": "https://www.youtube.com/watch?v=MESmRJ-nD50",
    "title": "LECĄ WIÓRY",
    "artist": "NEWGEN x Majki feat. ogmarceli, Funky Beatz"
  },
  {
    "url": "https://www.youtube.com/watch?v=Nq-7Bj2aMIQ",
    "title": "VANILLA",
    "artist": "Friz x Przemek.Pro"
  },
  {
    "url": "https://www.youtube.com/watch?v=cpp69ghR1IM",
    "title": "Şımarık",
    "artist": "Tarkan"
  },
  {
    "url": "https://www.youtube.com/watch?v=vaJ5OLcer5E",
    "title": "PUK PUK",
    "artist": "Brokies"
  },
  {
    "url": "https://www.youtube.com/watch?v=tc7PfwxrkAA",
    "title": "10 na 10",
    "artist": "eLove"
  },
  {
    "url": "https://www.youtube.com/watch?v=L8eRzOYhLuw",
    "title": "Break Free",
    "artist": "Ariana Grande feat. Zedd"
  },
  {
    "url": "https://www.youtube.com/watch?v=oBrn-Vn16j4",
    "title": "Z Tobą Nie Umiem Wygrać",
    "artist": "Ania Dąbrowska"
  },
  {
    "url": "https://www.youtube.com/watch?v=FBhwK89YTSs",
    "title": "Środa Czwartek",
    "artist": "Video"
  },
  {
    "url": "https://www.youtube.com/watch?v=0DCmDBRunS8",
    "title": "1DAY IN LA",
    "artist": "francis, bambi, Oki"
  },
  {
    "url": "https://www.youtube.com/watch?v=pIqKENz7vW4",
    "title": "ARIGATO",
    "artist": "Ekipa"
  },
  {
    "url": "https://www.youtube.com/watch?v=SOYnjrs6I0k",
    "title": "dopóki się nie znüdzisz",
    "artist": "MIÜ feat. Zalia"
  },
  {
    "url": "https://www.youtube.com/watch?v=94SRf0JMKAI",
    "title": "NIENAWIDZĘ WARSZAWY",
    "artist": "Otsochodzi"
  },
  {
    "url": "https://www.youtube.com/watch?v=EzbRZnrzzKc",
    "title": "DELI SUPREME",
    "artist": "MJ Deli"
  },
  {
    "url": "https://www.youtube.com/watch?v=IJvJ-30ZD_Y",
    "title": "to nieprawda, że nie lubisz róż ;**",
    "artist": "Mata feat. Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=mBZ4mjtbwXU",
    "title": "ZA KOGO MNIE MASZ?",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=PQKoNp3jBkM",
    "title": "Mami",
    "artist": "730 Huncho & Malik Montana"
  },
  {
    "url": "https://www.youtube.com/watch?v=PckE05ZLlW4",
    "title": "CHA CHA",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=SeIJmciN8mo",
    "title": "Starships",
    "artist": "Nicki Minaj"
  },
  {
    "url": "https://www.youtube.com/watch?v=T2s8Y_tLUz0",
    "title": "8:08",
    "artist": "Sobel feat. Malik Montana, Oskar83"
  },
  {
    "url": "https://www.youtube.com/watch?v=Bxzjg6gCb_U",
    "title": "Lubiła tańczyć",
    "artist": "Rotary"
  },
  {
    "url": "https://www.youtube.com/watch?v=W1jIuwYGIrU",
    "title": "Zanim pójdę",
    "artist": "happysad"
  },
  {
    "url": "https://www.youtube.com/watch?v=o71HQWqi68U",
    "title": "Kryzysowa narzeczona",
    "artist": "Lady Pank"
  },
  {
    "url": "https://www.youtube.com/watch?v=IWnnhRNUOMQ",
    "title": "Zamki na piasku",
    "artist": "Lady Pank"
  },
  {
    "url": "https://www.youtube.com/watch?v=QSS_PZw_iek",
    "title": "Chwile jak Te",
    "artist": "Bednarek feat. Staff"
  },
  {
    "url": "https://www.youtube.com/watch?v=q4EM1jSg92k",
    "title": "Dzieci wybiegły",
    "artist": "Elektryczne Gitary"
  },
  {
    "url": "https://www.youtube.com/watch?v=tm5Z88WFiqs",
    "title": "Parapetówa",
    "artist": "SB Maffija"
  },
  {
    "url": "https://www.youtube.com/watch?v=hjUtDjcej2s",
    "title": "(Zabiłeś tę miłość) Nie ma nas",
    "artist": "Patty"
  },
  {
    "url": "https://www.youtube.com/watch?v=-oFvxGaaaYQ",
    "title": "To co nam było",
    "artist": "Red Lips"
  },
  {
    "url": "https://www.youtube.com/watch?v=oW4HEwua1Do",
    "title": "Nie kłam że mnie kochasz",
    "artist": "Ewelina Flinta i Łukasz Zagrobelny"
  },
  {
    "url": "https://www.youtube.com/watch?v=M93nWdvlSrc",
    "title": "Nie powiem jak (Aeroplane)",
    "artist": "Honorata Skarbek"
  },
  {
    "url": "https://www.youtube.com/watch?v=bRircB2hwSU",
    "title": "Byłaś dla Mnie Wszystkim",
    "artist": "Poparzeni Kawą Trzy"
  },
  {
    "url": "https://www.youtube.com/watch?v=BzUet_Ge3DI",
    "title": "Radio Song",
    "artist": "Afromental"
  },
  {
    "url": "https://www.youtube.com/watch?v=iLafKDM-E9U",
    "title": "Sacrum",
    "artist": "Mezo, Tabb i Kasia Wilk"
  },
  {
    "url": "https://www.youtube.com/watch?v=DK_0jXPuIr0",
    "title": "What Do You Mean?",
    "artist": "Justin Bieber"
  },
  {
    "url": "https://www.youtube.com/watch?v=AJtDXIazrMo",
    "title": "Love Me Like You Do",
    "artist": "Ellie Goulding"
  },
  {
    "url": "https://www.youtube.com/watch?v=09R8_2nJtjg",
    "title": "Sugar",
    "artist": "Maroon 5"
  },
  {
    "url": "https://www.youtube.com/watch?v=VbfpW0pbvaU",
    "title": "Stitches",
    "artist": "Shawn Mendes"
  },
  {
    "url": "https://www.youtube.com/watch?v=qpgTC9MDx1o",
    "title": "Animals",
    "artist": "Maroon 5"
  },
  {
    "url": "https://www.youtube.com/watch?v=p7m-2wVbT-c",
    "title": "The Nights (Avicii By Avicii)",
    "artist": "Avicii"
  },
  {
    "url": "https://www.youtube.com/watch?v=fWNaR-rxAic",
    "title": "Call Me Maybe",
    "artist": "Carly Rae Jepsen"
  },
  {
    "url": "https://www.youtube.com/watch?v=9bZkp7q19f0",
    "title": "Gangnam Style",
    "artist": "PSY"
  },
  {
    "url": "https://www.youtube.com/watch?v=e-fA-gBCkj0",
    "title": "Locked out of Heaven",
    "artist": "Bruno Mars"
  },
  {
    "url": "https://www.youtube.com/watch?v=fwK7ggA3-bU",
    "title": "One More Night",
    "artist": "Maroon 5"
  },
  {
    "url": "https://www.youtube.com/watch?v=KRaWnd3LJfs",
    "title": "Payphone",
    "artist": "Maroon 5 feat. Wiz Khalifa"
  },
  {
    "url": "https://www.youtube.com/watch?v=_cUM4SlY2_o",
    "title": "Starships",
    "artist": "Nicki Minaj"
  },
  {
    "url": "https://www.youtube.com/watch?v=9I9Ar6upx34",
    "title": "This Is Love",
    "artist": "will.i.am feat. Eva Simons"
  },
  {
    "url": "https://www.youtube.com/watch?v=2zNSgSzhBfM",
    "title": "Can't Hold Us",
    "artist": "Macklemore & Ryan Lewis feat. Ray Dalton"
  },
  {
    "url": "https://www.youtube.com/watch?v=5jlI4uzZGjU",
    "title": "Feel This Moment",
    "artist": "Pitbull feat. Christina Aguilera"
  },
  {
    "url": "https://www.youtube.com/watch?v=47dtFZ8CFo8",
    "title": "Safe and Sound",
    "artist": "Capital Cities"
  },
  {
    "url": "https://www.youtube.com/watch?v=hHUbLv4ThOo",
    "title": "Timber",
    "artist": "Pitbull feat. Kesha"
  },
  {
    "url": "https://www.youtube.com/watch?v=My2FRPA3Gf8",
    "title": "Wrecking Ball",
    "artist": "Miley Cyrus"
  },
  {
    "url": "https://www.youtube.com/watch?v=PIh2xe4jnpk",
    "title": "Rude",
    "artist": "MAGIC!"
  },
  {
    "url": "https://www.youtube.com/watch?v=vWaRiD5ym74",
    "title": "Cake By The Ocean",
    "artist": "DNCE"
  },
  {
    "url": "https://www.youtube.com/watch?v=tD4HCZe-tew",
    "title": "Lush Life",
    "artist": "Zara Larsson"
  },
  {
    "url": "https://www.youtube.com/watch?v=UtF6Jej8yb4",
    "title": "The Nights",
    "artist": "Avicii"
  },
  {
    "url": "https://www.youtube.com/watch?v=cHHLHGNpCSA",
    "title": "Waiting For Love",
    "artist": "Avicii"
  },
  {
    "url": "https://www.youtube.com/watch?v=k8f4lcwKz6g",
    "title": "Sugar",
    "artist": "Maroon 5"
  },
  {
    "url": "https://www.youtube.com/watch?v=nwsewSMWIas",
    "title": "Mr. Saxobeat",
    "artist": "Alexandra Stan"
  },
  {
    "url": "https://www.youtube.com/watch?v=KQ6zr6kCPj8",
    "title": "Party Rock Anthem",
    "artist": "LMFAO feat. Lauren Bennett, GoonRock"
  },
  {
    "url": "https://www.youtube.com/watch?v=xXD5tltX9Pg",
    "title": "Umbrella",
    "artist": "Rihanna feat. JAY-Z"
  },
  {
    "url": "https://www.youtube.com/watch?v=PIb6AZdTr-A",
    "title": "Girls Just Want to Have Fun",
    "artist": "Cyndi Lauper"
  },
  {
    "url": "https://www.youtube.com/watch?v=pIgZ7gMze7A",
    "title": "Wake Me Up Before You Go-Go",
    "artist": "Wham!"
  },
  {
    "url": "https://www.youtube.com/watch?v=iEPTlhBmwRg",
    "title": "Moves Like Jagger",
    "artist": "Maroon 5 feat. Christina Aguilera"
  },
  {
    "url": "https://www.youtube.com/watch?v=7CTJcHjkq0E",
    "title": "Billie Jean",
    "artist": "Michael Jackson"
  },
  {
    "url": "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
    "title": "Despacito",
    "artist": "Luis Fonsi feat. Daddy Yankee"
  },
  {
    "url": "https://www.youtube.com/watch?v=uSD4vsh1zDA",
    "title": "I Gotta Feeling",
    "artist": "Black Eyed Peas"
  },
  {
    "url": "https://www.youtube.com/watch?v=tg00YEETFzg",
    "title": "We Found Love",
    "artist": "Rihanna feat. Calvin Harris"
  },
  {
    "url": "https://www.youtube.com/watch?v=XEjLoHdbVeE",
    "title": "Gimme! Gimme! Gimme! (A Man After Midnight)",
    "artist": "ABBA"
  },
  {
    "url": "https://www.youtube.com/watch?v=k2qgadSvNyU",
    "title": "New Rules",
    "artist": "Dua Lipa"
  },
  {
    "url": "https://www.youtube.com/watch?v=rK5TyISxZ_M",
    "title": "WHERE IS MY HUSBAND!",
    "artist": "RAYE"
  },
  {
    "url": "https://www.youtube.com/watch?v=eVli-tstM5E",
    "title": "Espresso",
    "artist": "Sabrina Carpenter"
  },
  {
    "url": "https://www.youtube.com/watch?v=JGwWNGJdvx8",
    "title": "Shape of You",
    "artist": "Ed Sheeran"
  },
  {
    "url": "https://www.youtube.com/watch?v=0J3vgcE5i2o",
    "title": "Promiscuous",
    "artist": "Nelly Furtado feat. Timbaland"
  },
  {
    "url": "https://www.youtube.com/watch?v=LOZuxwVk7TU",
    "title": "Toxic",
    "artist": "Britney Spears"
  },
  {
    "url": "https://www.youtube.com/watch?v=IXXxciRUMzE",
    "title": "About Damn Time",
    "artist": "Lizzo"
  },
  {
    "url": "https://www.youtube.com/watch?v=JRfuAukYTKg",
    "title": "Titanium",
    "artist": "David Guetta feat. Sia"
  },
  {
    "url": "https://www.youtube.com/watch?v=oX4Tdo3CfHw",
    "title": "Niegrzeczna Studentka",
    "artist": "Cypis x Diho x Majki"
  },
  {
    "url": "https://www.youtube.com/watch?v=LMGAkdA41f8",
    "title": "Jeszcze Nie Idziemy Spać",
    "artist": "Cypis"
  },
  {
    "url": "https://www.youtube.com/watch?v=VWPD-_nWT8I",
    "title": "Klubowa Vixa",
    "artist": "Cypis x Mokra Jolanta"
  },
  {
    "url": "https://www.youtube.com/watch?v=XLvk6YUXuSc",
    "title": "Duży Garaż",
    "artist": "Cypis"
  },
  {
    "url": "https://www.youtube.com/watch?v=mRzM3fLrTzs",
    "title": "Ja Cię Kocham",
    "artist": "Baciary"
  },
  {
    "url": "https://www.youtube.com/watch?v=70bNw1mUhPA",
    "title": "Takiego Janicka",
    "artist": "TerazMy"
  },
  {
    "url": "https://www.youtube.com/watch?v=jEw6rOrLCC4",
    "title": "Vodka, Cola, Sex",
    "artist": "Power Boy"
  },
  {
    "url": "https://www.youtube.com/watch?v=qTI-OniHrOk",
    "title": "Jesteś Zajebista",
    "artist": "Weekend"
  },
  {
    "url": "https://www.youtube.com/watch?v=xSPz6uq3c1g",
    "title": "Ona Działa Na Mnie Jak",
    "artist": "Piękni i Młodzi Dawid Narożny x AGBE"
  },
  {
    "url": "https://www.youtube.com/watch?v=1RdIhg1DvEg",
    "title": "W głowie",
    "artist": "Ania Dąbrowska"
  },
  {
    "url": "https://www.youtube.com/watch?v=faQdSdaOyPY",
    "title": "TAK TO LATA",
    "artist": "Bungee"
  },
  {
    "url": "https://www.youtube.com/watch?v=1WBFpkEBnN4",
    "title": "California",
    "artist": "White 2115"
  },
  {
    "url": "https://www.youtube.com/watch?v=qHZAp6ANIvY",
    "title": "AUTOBANA",
    "artist": "Bungee x Skolim"
  },
  {
    "url": "https://www.youtube.com/watch?v=S7lJsZE2obY",
    "title": "Zbuntowany Anioł",
    "artist": "Łobuzy"
  },
  {
    "url": "https://www.youtube.com/watch?v=I0ESn6cL_8Q",
    "title": "FIKU MIKU",
    "artist": "Bungee"
  },
  {
    "url": "https://www.youtube.com/watch?v=BNL6ImhgCnk",
    "title": "O JAK MIŁO",
    "artist": "Ekipa feat. $okolica, KuzynMichu, TOODAY"
  },
  {
    "url": "https://www.youtube.com/watch?v=LCcIx6bCcr8",
    "title": "Ona By Tak Chciała",
    "artist": "Ronnie Ferrari"
  },
  {
    "url": "https://www.youtube.com/watch?v=_YHa208H-Gc",
    "title": "Ona czuje we mnie piniądz",
    "artist": "Łobuzy"
  },
  {
    "url": "https://www.youtube.com/watch?v=1ndJvy74GHg",
    "title": "Policeman",
    "artist": "Jamal feat. Jambojet, USPM"
  },
  {
    "url": "https://www.youtube.com/watch?v=JvxG3zl_WhU",
    "title": "Ona Tańczy Dla Mnie",
    "artist": "Weekend"
  },
  {
    "url": "https://www.youtube.com/watch?v=GQjmPTTicSI",
    "title": "Będziemy pić",
    "artist": "Musicloft & Defis"
  },
  {
    "url": "https://www.youtube.com/watch?v=UE5ucSVhFr4",
    "title": "Uciekam do Alicante",
    "artist": "Ekipa feat. Bartek Kubicki, clearmind"
  },
  {
    "url": "https://www.youtube.com/watch?v=Ez7ihzYRFxg",
    "title": "jolka",
    "artist": "chillwagon"
  },
  {
    "url": "https://www.youtube.com/watch?v=evkC9LiR2sQ",
    "title": "KOCHASZ?",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=VFDAwVB6u54",
    "title": "Rainman",
    "artist": "Tymek feat. Trill Pem, Tede"
  },
  {
    "url": "https://www.youtube.com/watch?v=ppbtxQrjmic",
    "title": "Nie mam czasu na wakacje",
    "artist": "Żabson feat. Waima"
  },
  {
    "url": "https://www.youtube.com/watch?v=PjUbE2u5xxY",
    "title": "LOLA",
    "artist": "Żabson"
  },
  {
    "url": "https://www.youtube.com/watch?v=TZS-8J2Hczc",
    "title": "Puerto Bounce",
    "artist": "Żabson, Kizo, Zetha, Vladimir Cauchemar"
  },
  {
    "url": "https://www.youtube.com/watch?v=8hcMj5wWQcU",
    "title": "RIO / NA ŻYWO",
    "artist": "White 2115, Palar, Kizo"
  },
  {
    "url": "https://www.youtube.com/watch?v=krJ0X7Lm5E8",
    "title": "CALIFORNIA LOVE",
    "artist": "White 2115, VVSimon, Palar"
  },
  {
    "url": "https://www.youtube.com/watch?v=hQnh_13QDf0",
    "title": "RiRi",
    "artist": "White 2115"
  },
  {
    "url": "https://www.youtube.com/watch?v=JrG0F6yZt3Y",
    "title": "Big Mommy",
    "artist": "Oliwka Brazil"
  },
  {
    "url": "https://www.youtube.com/watch?v=XqyQ-KbSX0U",
    "title": "TO NIE MA ZNACZENIA",
    "artist": "bambi feat. OKI"
  },
  {
    "url": "https://www.youtube.com/watch?v=_F5zWau-MWM",
    "title": "jeszcze raz?",
    "artist": "OKI feat. Ewa Farna, Young Igi, Otsochodzi"
  },
  {
    "url": "https://www.youtube.com/watch?v=AC5jjDHDg28",
    "title": "Jakie To Uczucie?",
    "artist": "OKI"
  },
  {
    "url": "https://www.youtube.com/watch?v=ZdlK06nUVfc",
    "title": "ILE LAT?",
    "artist": "OKI i Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=rzPl9ou6SVU",
    "title": "CAŁE LATO",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=1rTV7DCnF3Y",
    "title": "Fiołkowe Pole",
    "artist": "Sobel"
  },
  {
    "url": "https://www.youtube.com/watch?v=INrd4Iwpsww",
    "title": "JAKBY JUTRA MIAŁO NIE BYĆ",
    "artist": "Sobel"
  }
]
