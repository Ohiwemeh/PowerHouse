"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type Leader = {
  name: string;
  role: string;
  image: string | null;
  highlight?: boolean;
};

function formatRole(role: string) {
  const titleCased = role
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.]$/, "")
    .toLowerCase()
    .replace(/(^|[\s,&/()-])([a-z])/g, (_, prefix, letter) =>
      `${prefix}${letter.toUpperCase()}`,
    );

  return titleCased
    .replace(/\bPhhttai\b/g, "PHHTTAI")
    .replace(/\bPro\b/g, "PRO");
}

const leaders: Leader[] = [
  {
    name: "Alhaji Hamza Adamu Kyari",
    role: "Chairman, PHHTTAI",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782384853/WhatsApp_Image_2026-06-25_at_10.18.29_kau8fe.jpg",
    highlight: true,
  },
  {
    name: "Engr. Ernest Ikechukwu Nwabuko",
    role: "National Secretary",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782828818/WhatsApp_Image_2026-06-30_at_14.50.26_k2lihz.jpg",
  },
  {
    name: "Dr Dominion Adie",
    role: "National Director of Administration",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782384853/WhatsApp_Image_2026-06-25_at_10.04.56_lmufqm.jpg",
  },
  {
    name: "Prof. Ekaette Ekpo",
    role: "Director of Women Affairs South.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795290813/WhatsApp_Image_2026-11-21_at_20.25.48_xfqpkw.jpg",
  },
  {
    name: "Timothy Enoch",
    role: "National Director of Conflict & Resolution",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782384853/WhatsApp_Image_2026-06-25_at_09.27.17_m6djp4.jpg",
  },
  {
    name: "Gowon Elaigwu",
    role: "National Director of Complaints",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782384853/WhatsApp_Image_2026-06-25_at_09.30.41_fznhcc.jpg",
  },
   {
    name: "Ben Akpa",
    role: "National Director Stakeholders Collaboration",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782985544/WhatsApp_Image_2026-07-01_at_18.05.43_cnhowr.jpg",
  },
   {
    name: "Ojo Monday",
    role: "National Director of Finance",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782999136/WhatsApp_Image_2026-07-02_at_12.12.30_qvqoj9.jpg",
  },
  {
    name: "Hamza Mukhtar",
    role: "Vice Chairman North",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782985545/WhatsApp_Image_2026-07-01_at_18.04.39_ydom90.jpg",
  },
  {
    name: "Amb Cletus Aniekan Ukoh",
    role: "Vice chairman south",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789046520/WhatsApp_Image_2026-09-10_at_14.13.14_ndyjns.jpg",
  },
   {
    name: "Eriye felicia",
    role: "Director of Social Welfare",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782985544/WhatsApp_Image_2026-07-01_at_12.45.06_mfhvfh.jpg",
  },
  {
    name: "Rev Dr Abraham Donubari Vin-Azor",
    role: "Director, Policy & Implementation",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782384854/WhatsApp_Image_2026-06-25_at_09.29.42_elsg7c.jpg",
  },
  {
    name: "Engr Melody E. Omorodion ",
    role: "Asst. National Director of Administration.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782670419/WhatsApp_Image_2026-06-26_at_12.41.13_u4vecf.jpg",
  },
  {
    name: "Janet Bennet Dangana",
    role: "Assistant National Secretary",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107409/Screenshot_2026-07-15_101923_rxmgis.png",
  },

  {
    name: "Prince Oyibo Jonathan",
    role: "National PRO",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782985544/WhatsApp_Image_2026-07-01_at_18.06.43_smhorb.jpg",
  },
  {
    name: "Amb. G T. Joseph Gbenga",
    role: "National Advisor/Spokesman",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782829467/WhatsApp_Image_2026-06-30_at_09.52.17_mofhwf.jpg",
  },
  {
    name: "Bar. Obi Joseph Chukwuma ",
    role: "Secretary, South Region",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789046520/WhatsApp_Image_2026-09-10_at_14.06.02_uj1hvw.jpg",
  },
  {
    name: "PROF. SIMEON PETER OLUSOLA GBELEYI (PhD, MD)",
    role: "Zonal Director, South West",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782670419/WhatsApp_Image_2026-06-26_at_12.41.13_1_adtbzl.jpg",
  },
 {
    name: "Hon AUWALU SULE MARBINI",
    role: "Director of Northeast",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789045163/WhatsApp_Image_2026-09-10_at_11.38.56_ddnudp.jpg",
  },
  {
    name: "Honourable Chidi Sam Wike",
    role: " Director South South",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1782988523/WhatsApp_Image_2026-07-02_at_11.16.28_twprzn.jpg",
  },
  {
    name: "Hon Mrs Nnenna Chris- Otuonye.",
    role: "Southeast Zonal Director",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1788359882/WhatsApp_Image_2026-09-02_at_13.54.40_kk8ach.jpg",
  },

  {
    name: "ALIYU MUHAMMAD RABIU",
    role: "North Central Zonal Director",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1788359882/WhatsApp_Image_2026-09-02_at_13.54.41_cwxokx.jpg",
  },
  {
    name: "Anthony obo Claudius ogosu",
    role: "Dir of social welfare south south",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789045163/WhatsApp_Image_2026-09-10_at_13.56.32_wp5iye.jpg",
  },
  {
    name: "AGUWA QUEEN IJEOMA",
    role: "Member National Legal Adviser",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789051432/WhatsApp_Image_2026-09-10_at_15.28.47_iwlogn.jpg",
  },
  {
    name: "NSIKAN ETUKUDO UKPONG, ESQ",
    role: "LEGAL ADVISER SOUTH.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789046520/WhatsApp_Image_2026-09-10_at_14.21.29_vz29sw.jpg",
  },
  {
    name: " Amb. Comr. Michael Godspower Eboigbe ",
    role: "Director, Transport and Logistics (South)",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795082761/WhatsApp_Image_2026-11-18_at_12.15.15_deufkp.jpg",
  },
  {
    name: " Hon. Suleiman Shika",
    role: "Zonal Director Northwest ",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795177567/WhatsApp_Image_2026-11-20_at_12.37.23_ydc54c.jpg",
  },
  {
    name: "ELDER. DR. GABRIEL MICHAEL COKER",
    role: "Director of Social Welfare South South",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795599341/WhatsApp_Image_2026-11-25_at_10.18.32_d1cxa2.jpg",
  },
  {
    name: "Amb. Dr. (Hon.) Osayomore Kingsley Omoruyi (DSI)",
    role: "Zonal Director of Logistics South South",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795599339/WhatsApp_Image_2026-11-25_at_10.24.12_u7xieh.jpg",
  },
];



// State Commissioners get their own subsection below the main leadership grid.
const commissioners: Leader[] = [
  {
    name: "AJEWOLE OLUSOLA TOSIN ",
    role: "LAGOS STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107393/WhatsApp_Image_2026-07-03_at_12.49.04_c7epvt.jpg",
  },
  { name: "Engr. James Meneko",
     role: "Delta State Commissioner", 
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743905/01_Engr_James_Meneko_Delta_State_Commissioner_fgwfrd.png"
   },
  {
    name: "ADETAYO FUNMITO ADESEYE",
    role: "OGUN STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107391/WhatsApp_Image_2026-07-03_at_12.49.04_4_yufcsb.jpg",
  },
  {
    name: "OLAJIDE AYORINDE EMMANUEL",
    role: "OYO STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107392/WhatsApp_Image_2026-07-03_at_12.49.04_2_dosymx.jpg",
  },
  {
    name: "ONILE KAMORUDEEN OLANIRAN ",
    role: "ONDO STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107393/WhatsApp_Image_2026-07-03_at_12.49.05_wolswa.jpg",
  },
  {
    name: "AMUSA ISHOLA. O. ",
    role: "EKITI STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784107391/WhatsApp_Image_2026-07-03_at_12.49.05_4_z0vdot.jpg",
  },
  {
    name: "AREMU ELIJAH ABIOYE ",
    role: "OSUN STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1784108332/edit_ttoxsq.jpg",
  },
  {
    name: "AMB. PRINCE AKOR ELIAS AKOR (JP) ",
    role: "Enugu State Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789045163/WhatsApp_Image_2026-09-10_at_13.27.13_fjbcyl.jpg",
  },
  {
    name: "Akpagu Gloria oluchi",
    role: "Ebonyi State Commissioner.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789045163/WhatsApp_Image_2026-09-10_at_13.46.22_uqvuar.jpg",
  },
  {
    name: "AMB.MRS CHIKEZIE AKUDO AUGUSTA",
    role: "IMO State Commissioner.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1789051480/WhatsApp_Image_2026-09-10_at_15.07.15_cwuac9.jpg",
  },
  {
    name: "Hon Ornguga Henry Teryima",
    role: "Benue state commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1794947165/WhatsApp_Image_2026-11-17_at_11.49.36_h1q5wv.jpg",
  },
  {
    name: "Hon Kelvin O Ojior",
    role: "Delta State Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1794947165/WhatsApp_Image_2026-11-17_at_12.01.56_nosryj.jpg",
  },
  {
    name: "Prof, Bassey Emmanuel",
    role: "Bayelsa State Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1794947184/WhatsApp_Image_2026-11-17_at_17.35.05_1_sohjs1.jpg",
  },
  {
    name: "Hon. Ezege Okon Eja",
    role: "Cross River Commissioner.",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795082760/WhatsApp_Image_2026-11-18_at_13.29.46_zjvafq.jpg",
  },
  {
    name: "Uduak Okokon Ekpeyong",
    role: "Akwa Ibom State commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795082760/WhatsApp_Image_2026-11-18_at_21.13.54_ncwn1o.jpg",
  },
  {
    name: "HON. AMB. UMWENI MATHEW ORHUE",
    role: "Edo State Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795111819/WhatsApp_Image_2026-11-19_at_18.57.18_u7yovr.jpg",
  },
  {
    name: "Ismail Musa Muhammad",
    role: "Nasarawa Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795182964/WhatsApp_Image_2026-11-20_at_13.59.09_xhjekv.jpg",
  },
  {
    name: "Dr. Okpukpan Silas Obot",
    role: "Anambra Commissioner",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499677/WhatsApp_Image_2026-11-23_at_21.34.21_xhdwa7.jpg",
  },
  {
    name: "AMB. UBANI CHINWENDU REGINA",
    role: "ABIA STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796925540/WhatsApp_Image_2026-12-09_at_15.15.35_1_goskvl.jpg",
  },
  {
    name: "Alh. Umar salisu",
    role: "KANO STATE COMMISSIONER",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796925544/WhatsApp_Image_2026-12-09_at_16.52.14_1_hkxzgf.jpg"
  }
];

const womenWings: Leader[] = [
  {
    name: " KOLAWOLE DEBORAH ABIOLA",
    role: "Women Wings Representative OSUN STATE",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760834/WhatsApp_Image_2026-11-26_at_19.53.57_g9hqho.jpg",
  },
  {
    name: " ETIM, COMFORT ETIM",
    role: "Women Wings Representative CROSS RIVER STATE",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760836/WhatsApp_Image_2026-11-26_at_19.53.57_1_zbcnza.jpg",
  },
  {
    name: " AMB(DR) CHIEF MRS FALETI OLUTAYO ADEOLA JP",
    role: "Women Wings Representative OYO STATE ",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760833/WhatsApp_Image_2026-11-26_at_19.53.57_2_jqjrac.jpg",
  },
  {
    name: "Yusuf Nurat Adetutu",
    role: "Women Wings Representative Ekiti State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760834/WhatsApp_Image_2026-11-26_at_19.53.57_3_dffoaq.jpg",
  },
  {
    name: "Tarimotimi Torunana",
    role: "Women Wings Representative Bayelsa State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760834/WhatsApp_Image_2026-11-26_at_19.53.58_idsfyi.jpg",
  },
  {
    name: "Gloria Elama Macauley",
    role: "Women Wings Representative Lagos State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760834/WhatsApp_Image_2026-11-26_at_19.53.58_1_tdcabg.jpg",
  },
  {
    name: "GLORIA JALOGHO",
    role: "Women Wings Representative DELTA STATE ",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760838/WhatsApp_Image_2026-11-26_at_20.09.35_wq2wkc.jpg",
  },
  {
    name: "ADEBIYI OLUYEMI ESTHER",
    role: "Women Wings Representative ONDO STATE",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760833/WhatsApp_Image_2026-11-27_at_03.46.43_vjt10p.jpg",
  },
  {
    name: "Blessing Emmanuel",
    role: "Women Wings Representative Rivers State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760833/WhatsApp_Image_2026-11-27_at_03.47.34_g0gbve.jpg",
  },
  {
    name: "Madu Florence Tochi ",
    role: "Women Wings Representative Enugu State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760833/WhatsApp_Image_2026-11-27_at_03.47.34_1_fmmp4x.jpg",
  },
  {
    name: "Ekechukwu Evelyn Nmaugo",
    role: "Women Wings Representative Imo State",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795760832/WhatsApp_Image_2026-11-27_at_03.47.35_hhqnt2.jpg",
  },


]


const SenatorialDistrictCoordinator : Leader[] = [
  {
    name: "HON ADEDUYITE CHARLES",
    role: "SENATORIAL DISTRICT COORDINATOR ONDO STATE",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795440390/WhatsApp_Image_2026-11-22_at_20.04.32_x1dsx6.jpg",
  },
  {
    name: "AMB MRS SHITTU SHEFIAT ABIMBOLA ",
    role: "OYO SOUTH SENATORIAL COORDINATOR",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795440390/WhatsApp_Image_2026-11-21_at_18.07.48_xiqogb.jpg",
  },
  {
    name: "OJUDU CLEMENT AJAYI",
    role: "ONDO NORTH SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795440390/WhatsApp_Image_2026-11-21_at_20.08.56_yvqyil.jpg",
  },
  {
    name: "OKEBUNMI ABAYOMI ODUNAYO",
    role: "OYO NORTH SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795440391/WhatsApp_Image_2026-11-21_at_20.08.57_dbrudw.jpg",
  },
  {
    name: "Oladunjoye Temitope Ebenezer",
    role: "Ekiti Central Senatorial Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795440390/WhatsApp_Image_2026-11-21_at_20.25.24_rummkw.jpg",
  },
  {
    name: "Adeyemi Tolulope Adeyinka",
    role: "Post-Osun West Senatorial District Coordinator ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441105/WhatsApp_Image_2026-11-23_at_14.25.08_c8xoto.jpg",
  },
  {
    name: "Biragbara Dornu Gift",
    role: "Rivers south East Senatorial District Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441104/WhatsApp_Image_2026-11-23_at_14.25.09_dhqkgp.jpg",
  },
  {
    name: "Imasuen Mercy Eunice ",
    role: "Oyo Central senatorial District Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441104/WhatsApp_Image_2026-11-23_at_14.25.09_1_omjemy.jpg",
  },
  {
    name: "Ojike Ojike Kalu",
    role: "Abia North Senatorial coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441103/WhatsApp_Image_2026-11-23_at_14.25.09_2_qg44tg.jpg",
  },
  {
    name: "Sofusi Adetutu Olubusayo",
    role: "Ogun center senatorial district coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.10_pueneh.jpg",
  },
  {
    name: "Dr. Williams Agbam",
    role: "Rivers East senotorial coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.10_1_jtrksx.jpg",
  },
  {
    name: "Dr NOSIRU TIJANI ABAYOMI,PhD",
    role: "OGUN WEST SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.10_2_zpq6wa.jpg",
  },
  {
    name: "LADE-FASUA FLORENCE",
    role: "Ondo Central Senatorial District Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.11_a90har.jpg",
  },
  {
    name: "EDIAGBONYA MAUREEN IYORE",
    role: "EDO NORTH SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.12_mkoa0f.jpg",
  },
  {
    name: "Amaka Ann Orogwu ",
    role: "Ebonyi North Senatorial District Coordinator ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441101/WhatsApp_Image_2026-11-23_at_14.25.12_1_hs7bdi.jpg",
  },
  {
    name: "Samuel chuks onwochei",
    role: "Lagos State central senatorial district coordinator ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441102/WhatsApp_Image_2026-11-23_at_14.25.13_zckxuy.jpg",
  },
  {
    name: "AMOS IKECHUKWU",
    role: "ABIA SOUTH SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441101/WhatsApp_Image_2026-11-23_at_14.25.13_1_cafu42.jpg",
  },
  {
    name: "David Ejoor Igbuduma",
    role: "Delta South Senatorial Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441101/WhatsApp_Image_2026-11-23_at_14.25.14_xyrg3i.jpg",
  },
  {
    name: "Hon.Uche Benjamin Chiejina",
    role: "Delta North Senatorial Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441101/WhatsApp_Image_2026-11-23_at_14.25.15_b3zogj.jpg",
  },
  {
    name: "AMB  DR .JAMES GRAHAM",
    role: "BAYELSA EAST SENATORIAL COORDINATOR ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795441101/WhatsApp_Image_2026-11-23_at_14.31.34_umy7rp.jpg",
  },
  {
    name: "Kashimana Lucy Age",
    role: "Benue north senatorial district coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795444325/WhatsApp_Image_2026-11-23_at_15.25.16_takhms.jpg",
  },
  {
    name: "ODJUVWUEDERHIE AKEMU ",
    role: "DELTA CENTRAL SENATORIAL COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795444325/WhatsApp_Image_2026-11-23_at_15.25.19_qdbbi0.jpg",
  },
  {
    name: "IKEZE CHINYERE ELIZABETH",
    role: "ANAMBRA NORTH SENATORIAL COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795444324/WhatsApp_Image_2026-11-23_at_15.25.19_1_zkbrnc.jpg",
  },
  {
    name: "BELLO GANIYU OLADELE ",
    role: "OSUN CENTRAL SENATORIAL DISTRICT COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795444324/WhatsApp_Image_2026-11-23_at_15.25.19_3_j7elsy.jpg",
  },
  {
    name: "Idam Patrick Ibe",
    role: "Ebonyi South Senatorial Dirtrict Coordinator",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795445446/WhatsApp_Image_2026-11-23_at_15.45.33_z1uyeg.jpg",
  },
  {
    name: "Chukwuma Nonye Christiana",
    role: "Anambra  South Senatorial Zonal CORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795445445/WhatsApp_Image_2026-11-23_at_15.45.34_pwprn3.jpg",
  },
  {
    name: "Victor O. N. Iwuno,Esq,",
    role: "Zonal Coordinator Anambra Central Senatorial Zone",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795445444/WhatsApp_Image_2026-11-23_at_15.45.34_1_fqmn3x.jpg",
  },
  {
    name: "IKEZE CHINYERE ELIZABETH",
    role: "POST ANAMBRA NORTH SENATORIAL ZONAL COORDINATOR",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795445444/WhatsApp_Image_2026-11-23_at_15.45.35_fa4omu.jpg",
  },
  {
    name: "Amaka Ann Orogwu",
    role: "Senatorial District Coordinator Ebonyi State",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795445448/WhatsApp_Image_2026-11-23_at_15.46.52_nybipk.jpg",
  },
  {
    name: "zulike Callistus Uchenna",
    role: "Senatorial District Coordinator Owerri State",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499676/WhatsApp_Image_2026-11-23_at_20.47.00_axt7rp.jpg",
  },
  {
    name: "Comr. Samuel Odeh ",
    role: "Senatorial District Coordinator Benue South Center, Zone C.",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499676/WhatsApp_Image_2026-11-24_at_01.00.58_btgmhx.jpg",
  },
  {
    name: "Udoebire,  Mercy Solomon",
    role: "Senatorial District Coordinator Ikot Ekpene, Akwa Ibom State",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499677/WhatsApp_Image_2026-11-24_at_06.32.10_xfe6z3.jpg",
  },
  {
    name: "PETER NONYE MADUAKO ",
    role: "Senatorial District Coordinator Orlu zone",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499676/WhatsApp_Image_2026-11-23_at_20.47.00_1_ktgaai.jpg",
  },
  {
    name: "Chima Charles Amaechi",
    role: "Senatorial District Coordinator Okigwe",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795499677/WhatsApp_Image_2026-11-23_at_20.48.07_ca6uh0.jpg",
  },
  {
    name: "Dr kamanu Louis orji",
    role: "Senatorial District Coordinator ENUGU EAST ZONE",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795502363/Screenshot_2026-11-24_073715_jcdv3l.png",
  },
  {
    name: "OGBONNA OLIVER CHUKWUEBUKA",
    role: "Senatorial District Coordinator ENUGU NORTH",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795502350/WhatsApp_Image_2026-11-24_at_07.26.59_onm50t.jpg",
  },
  {
    name: "Hon Amadi Jude Onyeka",
    role: "Senatorial District Coordinator Enugu-West",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795502350/WhatsApp_Image_2026-11-24_at_07.26.59_1_uhnunt.jpg",
  },
  {
    name: "Bassey Friday Frank",
    role: "Senatorial District Coordinator Eket",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795537578/WhatsApp_Image_2026-11-24_at_16.28.59_tmdntv.jpg",
  },
  {
    name: "Ann Nworie ",
    role: "Senatorial District Coordinator Ebonyi central",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795537578/WhatsApp_Image_2026-11-24_at_16.28.58_rq8roo.jpg",
  },
  {
    name: "Elder Samuel Abie Mongbe",
    role: "Senatorial District Coordinator Northern ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595122/WhatsApp_Image_2026-11-25_at_09.18.42_zbuqsb.jpg",
  },
  {
    name: "Patience Ani Mmonorborn",
    role: "Senatorial District Coordinator Central ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595122/WhatsApp_Image_2026-11-25_at_09.19.04_p8vxf6.jpg",
  },
  {
    name: "Arit Bassey Nsan ",
    role: "Senatorial District Coordinator Southern ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595123/WhatsApp_Image_2026-11-25_at_09.19.05_wmvacq.jpg",
  },
  {
    name: "Ebimotimi Weibaa Esq.",
    role: "Senatorial District Coordinator Bayelsa Central  ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595123/WhatsApp_Image_2026-11-25_at_08.24.46_up0dxp.jpg",
  },
  {
    name: "Ogedegbe clement Akhigbe ",
    role: "Senatorial District Coordinator Edo central ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595426/WhatsApp_Image_2026-11-25_at_09.27.39_k09t9h.jpg",
  },
  {
    name: "Joel G.Santos",
    role: "Senatorial District Coordinator Bayelsa West  ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795595665/WhatsApp_Image_2026-11-25_at_09.33.01_jij6b5.jpg",
  },
  {
    name: "Emmanuel Ekpo",
    role: "Senatorial District Coordinator Uyo ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795604825/WhatsApp_Image_2026-11-25_at_10.04.41_1_cmlbyo.jpg",
  },
  {
    name: "Paul Ehiwe",
    role: "Senatorial District Coordinator Lagos West ",
    image:"https://res.cloudinary.com/dfdtcwwh3/image/upload/v1795604825/WhatsApp_Image_2026-11-25_at_11.34.46_nnhylv.jpg",
  },
   { name: "Frank Uromieyaghan", 
    role: "Delta South Senatorial District Coordinator",
     image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743906/02_Frank_Uromieyaghan_Delta_South_Senatorial_District_Coordinator_liy2ub.png"
    },
  { name: "Chief Osita Ijomah",
    role: "Delta North Senatorial District Coordinator",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743907/03_Chief_Osita_Ijomah_Delta_North_Senatorial_District_Coordinator_q1b6eb.png" },
  { name: "Mrs. Kate Temisa", 
    role: "Delta Central Senatorial District Coordinator", 
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743907/04_Mrs_Kate_Temisa_Delta_Central_Senatorial_District_Coordinator_o4vmji.png" },
   {
    name: "Nwadinma Ogbonna Chijindu",
    role: "Abia South Senatorial District Coordinator",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796925543/WhatsApp_Image_2026-12-09_at_15.15.33_1_j9mb9s.jpg",
  },
  {
    name: "Kanu C Idei ",
    role: "Abia North Senatorial District Coordinator",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796925541/WhatsApp_Image_2026-12-09_at_15.15.34_2_ojsb6y.jpg",
  },
  {
    name: "UKA MARCUS EGWUONWU",
    role: "Abia central Senatorial District Coordinator",
    image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796925546/WhatsApp_Image_2026-12-09_at_15.15.34_3_ncy4gm.jpg",
  },
  // {
  //   name: "",
  //   role: "Senatorial District Coordinator ",
  //   image:"",
  // },
  
 
  
];

const LocalGovernmentCoordinators: Leader[] = [
  // Akwa Ibom State (31)
  { name: "Comr. Samuel Essien", role: "Abak Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/01_Comr_Samuel_Essien_Abak_uhsqik.png" },
  { name: "Macus Abraham Isaac", role: "Eastern Obolo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741516/02_Macus_Abraham_Isaac_Eastern_Obolo_ogbye0.png" },
  { name: "Jolly James Atai", role: "Eket Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741516/03_Jolly_James_Atai_Eket_domisn.png" },
  { name: "Pst. Macauley J. Nyoho", role: "Esit Eket Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741516/04_Pst_Macauley_J_Nyoho_Esit_Eket_pe3wng.png" },
  { name: "Ukpong Ukpong Udofia", role: "Essien Udim Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/05_Ukpong_Ukpong_Udofia_Essien_Udim_egfdn7.png" },
  { name: "Ekanem Etetor Imonte", role: "Etim Ekpo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/06_Ekanem_Etetor_Imonte_Etim_Ekpo_jkf2ae.png" },
  { name: "Daniel Ime Daniel", role: "Etinan Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/07_Daniel_Ime_Daniel_Etinan_emsn1e.png" },
  { name: "Asuquo Asuquo", role: "Ibeno Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/08_Asuquo_Asuquo_Ibeno_tuw3p3.png" },
  { name: "Joseph Okon Essien", role: "Ibesikpo Asutan Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/09_Joseph_Okon_Essien_Ibesikpo_Asutan_zy6sgg.png" },
  { name: "Engr. Okokon David", role: "Ibiono Ibom Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/10_Engr_Okokon_David_Ibiono_Ibom_a8svpj.png" },
  { name: "Boniface F. Ikpan", role: "Ika Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741517/11_Boniface_F_Ikpan_IKA_LGA_uypy5p.png" },
  { name: "Isang Edem Udo", role: "Ikono Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/12_Isang_Edem_Udo_Ikono_LGA_okdhsj.png" },
  { name: "Idongesit Umoh", role: "Ikot Abasi Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/13_Idongesit_Umoh_Ikot_Abasi_n1upvg.png" },
  { name: "David Effiong Uwakmfon", role: "Ikot Ekpene Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/14_David_Effiong_Uwakmfon_Ikot_Ekpene_zgkkza.png" },
  { name: "Engr. Akaninyene B. Otu", role: "Ini Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/15_Engr_Akaninyene_B_Otu_INI_LG_xui1df.png" },
  { name: "Inyene Inameti Essah", role: "Itu Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741520/16_Inyene_Inameti_Essah_ITU_lmfohd.png" },
  { name: "Bassey Effiong Okon", role: "Mbo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741520/17_Bassey_Effiong_Okon_Mbo_yoz8m7.png" },
  { name: "Victor Reginous Esu", role: "Mkpat Enin Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741520/18_Victor_Reginous_Esu_Mkpat_Enin_r79pgz.png" },
  { name: "Aniekan Udo Dan", role: "Nsit Atai Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741521/19_Aniekan_Udo_Dan_Nsit_Atai_fhq7qu.png" },
  { name: "John Asuquo Bassey", role: "Nsit Ibom Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741520/20_John_Asuquo_Bassey_Nsit_Ibom_cjhcfw.png" },
  { name: "Inyang Gabriel Ekpo", role: "Nsit Ubium Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741521/21_Inyang_Gabriel_Ekpo_Nsit_Ubium_fpjgls.png" },
  { name: "Jimmy Raphael Umouyoh", role: "Obot Akara Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/22_Jimmy_Raphael_Umouyoh_Obot_Akara_ti2fsz.png" },
  { name: "Felix Patrick Ebenso", role: "Okobo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/23_Felix_Patrick_Ebenso_Okobo_z89q78.png" },
  { name: "Kufre Evans Udo", role: "Onna Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/24_Kufre_Evans_Udo_Onna_sds1lw.png" },
  { name: "Wisdom Anietie James", role: "Oron Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/25_Wisdom_Anietie_James_Oron_idgmhk.png" },
  { name: "Itoro Monday Akpan", role: "Oruk Anam Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/26_Itoro_Monday_Akpan_Oruk_Anam_ugxybo.png" },
  { name: "Andem Linus Andem", role: "Udung Uko Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/27_Andem_Linus_Andem_Udung_Uko_gj7xku.png" },
  { name: "Godwin Alexander Akpan", role: "Ukanafun Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741518/28_Godwin_Alexander_Akpan_Ukanafun_h5xh8b.png" },
  { name: "Utitofonidara Paul M.", role: "Uruan Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/29_Utitofonidara_Paul_M_Uruan_nb2jd1.png" },
  { name: "Victor Kponuko E.", role: "Urue Offiong/Uruko Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/30_Victor_Kponuko_E_Urue_Offiong_Uruko_g7hjkx.png" },
  { name: "Victor James Orok", role: "Uyo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796741519/31_Victor_James_Orok_Uyo_LG_x70jik.png" },

  // Delta State (22)
  { name: "Jane Ifeoma Akemu", role: "Uvwie Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177100/17_Jane_Ifeoma_Akemu_Uvwie_yz1vaa.jpg" },
  { name: "Dr. Obukadeta Erhuvwu Danieli", role: "Ughelli South Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177102/18_Obukadeta_Erhuvwu_Danieli_Ughelli_South_snff9c.jpg" },
  { name: "Comr. Joseph Egbo", role: "Okpe Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177102/22_Joseph_Egbo_Okpe_sihijo.jpg" },
  { name: "Edafienene Festus Ovuakpo", role: "Ughelli North Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177102/19_Edafienene_Festus_Ovuakpo_Ughelli_North_sbswkd.jpg" },
  { name: "Onovbiona Happy", role: "Ethiope East Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177102/21_Onovbiona_Happy_Ethiope_East_lrxzmd.jpg" },
  { name: "Sir Akpoyibo Prosper", role: "Ethiope West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177105/23_Akpoyibo_Prosper_Ethiope_West_uwcx1e.jpg" },
  { name: "Ighodaye Aghogho", role: "Sapele Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177102/20_Ighodaye_Aghogho_Sapele_qctais.jpg" },
  { name: "Ogheneochuko Eugene Okeoghene", role: "Burutu Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177086/06_Ogheneochuko_Eugene_Okeoghene_Burutu_l4f7eg.jpg" },
  { name: "Oribioye Joseph", role: "Warri South Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177086/03_Oribioye_Joseph_Warri_South_zqxn4g.jpg" },
  { name: "Uku Omamuli", role: "Warri South West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177092/08_Uku_Omamuli_Warri_South_West_sk3hs9.jpg" },
  { name: "Odisi Ebikefe Kelvin", role: "Patani Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177087/04_Odisi_Ebikefe_Kelvin_Patani_o6cwo1.jpg" },
  { name: "Ogoro Shedrack Ajirioghene", role: "Isoko South Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177086/01_Ogoro_Shedrack_Ajirioghene_Isoko_South_waayuw.jpg" },
  { name: "Onwo Enifome Tina", role: "Bomadi Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177092/09_Onwo_Enifome_Tina_Bomadi_sllpdb.jpg" },
  { name: "Ashibuogwu Charles Omola", role: "Aniocha South Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177097/13_Ashibuogwu_Charles_Omola_Aniocha_South_qrohys.jpg" },
  { name: "Anthony Sandra Chidi", role: "Ika North East Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177097/16_Anthony_Sandra_Chidi_Ika_North_East_llzrep.jpg" },
  { name: "Chuks Edward Onwuli", role: "Oshimili North Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177092/12_Chuks_Edward_Onwuli_Oshimili_North_briyl9.jpg" },
  { name: "Ikechukwu Tessy", role: "Ndokwa West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177097/14_Ikechukwu_Tessy_Ndokwa_West_svcydm.jpg" },
  { name: "Samuel-Mmobuosi Sandra Tega", role: "Aniocha North Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177094/10_Samuel-Mmobuosi_Sandra_Tega_Aniocha_North_aq2jwa.jpg" },
  { name: "Oluku Samuel", role: "Warri North Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177086/02_Oluku_Samuel_Warri_North_emekko.jpg" },
  { name: "Hon. Okakwu Ambrose Nnamdi", role: "Oshimili South Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177094/11_Okakwu_Ambrose_Nnamdi_Oshimili_South_z6nm7i.jpg" },
  { name: "Edemanya Onyemaechi Felix", role: "Ndokwa East Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177099/15_Edemanya_Onyemaechi_Felix_Ndokwa_East_s4qckx.jpg" },
  { name: "Augustine Patricia Uzezi", role: "Isoko North Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177090/07_Augustine_Patricia_Uzezi_Isoko_North_p77wij.jpg" },

  // Benue State (23)
  { name: "Owobi Janet", role: "Ado Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743926/01_Owobi_Janet_Ado_vhmagb.png" },
  { name: "Egahi Samuel", role: "Agatu Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743927/02_Egahi_Samuel_Agatu_ibkihn.png" },
  { name: "Edo Patrick Usman", role: "Apa Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743928/03_Edo_Patrick_Usman_Apa_e1ngia.png" },
  { name: "Akume Dese Cosmas", role: "Buruku Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743928/04_Akume_Dese_Cosmas_Buruku_qdakeg.png" },
  { name: "Orseer Akpagher", role: "Gboko Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743929/05_Orseer_Akpagher_Gboko_peivwb.png" },
  { name: "Terver Ortese", role: "Guma Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743929/06_Terver_Ortese_Guma_dayzuy.png" },
  { name: "Tayol Terngu Joseph", role: "Gwer East Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743930/07_Tayol_Terngu_Joseph_Gwer_East_enqbmg.png" },
  { name: "Anyam Mark", role: "Gwer West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743931/08_Anyam_Mark_Gwer_West_tvm4rg.png" },
  { name: "Tswam Saasha", role: "Katsina-Ala Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743932/09_Tswam_Saasha_Katsina_Ala_uzvddw.png" },
  { name: "Ajai Nelson Terdoo", role: "Konshisha Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743933/10_Ajai_Nelson_Terdoo_Konshisha_cxnztv.png" },
  { name: "Emmanuel Fateman Iorwuese", role: "Kwande Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743933/11_Emmanuel_Fateman_Iorwuese_Kwande_fsyexo.png" },
  { name: "Mbakuuv Eric Terna", role: "Logo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743934/12_Mbakuuv_Eric_Terna_Logo_mpacy5.png" },
  { name: "Vincent Teryila Dyege", role: "Makurdi Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743935/13_Vincent_Teryila_Dyege_Makurdi_uxkyex.png" },
  { name: "Okebe Lazarus Achum", role: "Obi Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743935/14_Okebe_Lazarus_Achum_Obi_kl5xs8.png" },
  { name: "Mr. Dio Apeh Igoche", role: "Ogbadibo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743936/15_Mr_Dio_Apeh_Igoche_Ogbadibo_tl6kkv.png" },
  { name: "Oche Emmanuel", role: "Ohimini Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743937/16_Oche_Emmanuel_Ohimini_zjjexl.png" },
  { name: "Eriba Onayi Blessing", role: "Oju Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743937/17_Eriba_Onayi_Blessing_Oju_uemapk.png" },
  { name: "Odeh Nelson", role: "Okpokwu Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743938/18_Odeh_Nelson_Okpokwu_sxo5mm.png" },
  { name: "Simon Abu Sunday", role: "Otukpo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743939/19_Simon_Abu_Sunday_Otukpo_k8nn6u.png" },
  { name: "Raymond Angwe Chienyi", role: "Tarka Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743940/20_Raymond_Angwe_Chienyi_Tarka_hykb1q.png" },
  { name: "Aveir Jude Mmough", role: "Ukum Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743940/21_Aveir_Jude_Mmough_Ukum_xtplb9.png" },
  { name: "Avavikpa Doowuese Valentina", role: "Ushongo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743941/22_Avavikpa_Doowuese_Valentina_Ushongo_hff3zn.png" },
  { name: "Mmemshima Comfort Adaa", role: "Vandeikya Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1796743942/23_Mmemshima_Comfort_Adaa_Vandeikya_vione4.png" },

  // Ekiti State (16)
  { name: "Belony Olumuyiwa", role: "Ado Ekiti Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177074/01_Belony_Olumuyiwa_Ado_Ekiti_mcmldm.jpg" },
  { name: "Adedayo Adekemi Fola", role: "Efon Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177075/02_Adedayo_Adekemi_Fola_Efon_y7hwtz.jpg" },
  { name: "Ayeni Akindele Ojo", role: "Ekiti East Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177075/03_Ayeni_Akindele_Ojo_Ekiti_East_z82c7k.jpg" },
  { name: "Adeduyite Ayomiposi T.", role: "Ekiti South West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177073/04_Adeduyite_Ayomiposi_T_Ekiti_South_West_f0dgxa.jpg" },
  { name: "Oyewole Samuel Gbenga", role: "Ekiti West Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177075/05_Oyewole_Samuel_Gbenga_Ekiti_West_nodwx8.jpg" },
  { name: "Ajiboye Micheal Ayodele", role: "Emure Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177074/06_Ajiboye_Micheal_Ayodele_Emure_uljtdg.jpg" },
  { name: "Oladele John Olaleye", role: "Gbonyin Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177075/07_Oladele_John_Olaleye_Gbonyin_ozbqge.jpg" },
  { name: "Owolabi Faith Oluwaseyi", role: "Ido-Osi Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177073/08_Owolabi_Faith_Oluwaseyi_Ido-Osi_fzjgvp.jpg" },
  { name: "Ajayi Ifeoluwa Felix", role: "Ifelodun/Irepodun Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177076/09_Ajayi_Ifeoluwa_Felix_Ifelodun-Irepodun_fhcbzm.jpg" },
  { name: "Adu Akinsola Alaba", role: "Ijero Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177076/10_Adu_Akinsola_Alaba_Ijero_edch7k.jpg" },
  { name: "Abiodun Olufisayo R.", role: "Ikere Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177073/11_Abiodun_Olufisayo_R_Ikere_wz9i1h.jpg" },
  { name: "Awote Kemisola Bosede", role: "Ikole Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177077/12_Awote_Kemisola_Bosede_Ikole_xwpgrw.jpg" },
  { name: "Adeleke Gbenga Bamkole", role: "Ilejemeje Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177073/13_Adeleke_Gbenga_Bamkole_Ilejemeje_al38bd.jpg" },
  { name: "Folaranmi Olagoke B.", role: "Ise/Orun Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177077/14_Folaranmi_Olagoke_B_Ise-Orun_cnvbof.jpg" },
  { name: "Agbemuko Felix", role: "Moba Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177076/15_Agbemuko_Felix_Moba_gtmrku.jpg" },
  { name: "Ibitoye Idowu Temitope", role: "Oye Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177077/16_Ibitoye_Idowu_Temitope_Oye_srf5oq.jpg" },

  // Lagos State (14)
  { name: "Oginni Samson Adedapo", role: "Lagos Mainland Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177107/01_Oginni_Samson_Adedapo_Lagos_Mainland_znxhci.jpg" },
  { name: "Abayomi Joseph Martins", role: "Ajeromi-Ifelodun Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177108/02_Abayomi_Joseph_Martins_Ajeromi-Ifelodun_qqhr1c.jpg" },
  { name: "Tobias Gift Chiamaka", role: "Ojo Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177107/03_Tobias_Gift_Chiamaka_Ojo_vw3vpc.jpg" },
  { name: "Temitayo Olawale Wayas", role: "Amuwo Odofin Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177107/04_Temitayo_Olawale_Wayas_Amuwo_Odofin_ojckf1.jpg" },
  { name: "Ottah Chinyere Juliana", role: "Badagry Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177108/05_Ottah_Chinyere_Juliana_Badagry_rbe67k.jpg" },
  { name: "Taiwo Titilayo Felicia", role: "Ikorodu Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177107/06_Taiwo_Titilayo_Felicia_Ikorodu_hevxfp.jpg" },
  { name: "Hammed Temitope Ololade", role: "Epe Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177109/07_Hammed_Temitope_Ololade_Epe_cuasyy.jpg" },
  { name: "Ebhamen Wilson", role: "Mushin Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177109/08_Ebhamen_Wilson_Mushin_om5q77.jpg" },
  { name: "Innocent Nwadei", role: "Alimosho Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177110/09_Innocent_Nwadei_Alimosho_goltdp.jpg" },
  { name: "Oni Gbadebo Temitope", role: "Ikeja Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177109/10_Oni_Gbadebo_Temitope_Ikeja_ueztiz.jpg" },
  { name: "Oyinlusi Oluwatoyin Kanmi", role: "Agege Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177111/11_Oyinlusi_Oluwatoyin_Kanmi_Agege_rnyznn.jpg" },
  { name: "Areo Gideon Oluwatobi", role: "Eti Osa Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177111/12_Areo_Gideon_Oluwatobi_Eti_Osa_jnozuk.jpg" },
  { name: "Folashade Aminat Lawal", role: "Ibeju Lekki Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177111/13_Folashade_Aminat_Lawal_Ibeju_Lekki_e2dfgh.jpg" },
  { name: "Emmanuel Chukudi Ozugwo", role: "Kosofe Local Government Coordinator", image: "https://res.cloudinary.com/dfdtcwwh3/image/upload/v1797177111/14_Emmanuel_Chukudi_Ozugwo_Kosofe_m737rb.jpg" },
];


// Ask Cloudinary for a small, face-cropped, auto-format version
function thumb(url: string) {
  return url.replace("/upload/", "/upload/w_240,h_240,c_fill,g_face,f_auto,q_auto/");
}

function LeaderCard({ leader, index }: { leader: Leader; index: number }) {
  const name = leader.name.trim();
  const initials = name === "TBA"
    ? "TBA"
    : name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, transition: { duration: 0.2, delay: 0 } }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col items-center rounded-2xl border bg-white p-6 text-center shadow-sm transition-[box-shadow] duration-300 hover:shadow-xl hover:shadow-navy/10 ${
        leader.highlight ? "border-brand/30 ring-1 ring-brand/20" : "border-navy/10"
      }`}
    >
      {leader.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-[10px] font-bold text-navy">
          Chairman
        </span>
      )}

      {/* Photo */}
      <div className={`relative mb-4 overflow-hidden rounded-full ${
        leader.highlight ? "h-28 w-28 ring-4 ring-brand/30" : "h-24 w-24"
      }`}>
        {leader.image ? (
          <Image
  src={thumb(leader.image)}
  alt={name}
  fill
  sizes="112px"
  unoptimized
  className="object-cover object-top"
/>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-navy/8">
            <span className="font-heading text-lg font-bold text-navy/30">{initials}</span>
          </div>
        )}
      </div>

      <h3 className={`font-heading font-bold leading-snug text-navy ${
        leader.highlight ? "text-base" : "text-sm"
      }`}>
        {leader.name === "TBA" ? (
          <span className="text-navy/30 italic">To be announced</span>
        ) : leader.name}
      </h3>
      <p className="mt-1 text-xs font-medium text-navy/50">{formatRole(leader.role)}</p>
    </motion.div>
  );
}

function LeaderGrid({ people }: { people: Leader[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {people.map((leader, i) => (
        <LeaderCard key={`${leader.name}-${leader.role}-${i}`} leader={leader} index={i} />
      ))}
    </div>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Leadership
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            The team driving reform
          </h2>
          <p className="mt-3 text-base text-navy/60">
            Meet the National Working Committee leading PHHTTAI&apos;s advocacy for
            tax reform across Nigeria.
          </p>
        </div>

        <LeaderGrid people={leaders} />

        <Subsection
          label="Commissioners"
          title="State Commissioners"
          description="Commissioners representing PHHTTAI across Nigeria&apos;s states."
          people={commissioners}
        />
        <Subsection
          label="Women Wings"
          title="Women Wings"
          description="Women Wings representing PHHTTAI across Nigeria&apos;s states."
          people={womenWings}
        />
        <Subsection
          label="Senatorial District Coordinators"
          title="Senatorial District Coordinators"
          description="Representing PHHTTAI across Nigeria&apos;s senatorial districts."
          people={SenatorialDistrictCoordinator}
        />
        <Subsection
          label="Local Government Coordinators"
          title="Local Government Coordinators"
          description="Representing PHHTTAI across Nigeria&apos;s local governments."
          people={LocalGovernmentCoordinators}
        />
      </div>
    </section>
  );
}

function Subsection({
  label,
  title,
  description,
  people,
}: {
  label: string;
  title: string;
  description: string;
  people: Leader[];
}) {
  return (
    <div className="mt-16">
      <div className="mb-8">
        <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
          {label}
        </span>
        <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-base text-navy/60">{description}</p>
      </div>
      <LeaderGrid people={people} />
    </div>
  );
}