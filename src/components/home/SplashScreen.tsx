// Tela de abertura (vinda da prévia aprovada): balões e confetes subindo, o logo da MV
// em PNG transparente contornado por fita de LED (como fachada), "Bem-vindo à festa!" em LED e fundo desfocado. Some sozinha em ~3 s ou com um toque.
// Aparece uma vez por carregamento da página. Se o JavaScript falhar, o CSS a esconde sozinho.
import { useEffect, useState } from "react";
import type React from "react";

let jaMostrou = false;

const CORES = ["#f29bb8", "#F6D36B", "#8fd6c2", "#2F5FD0", "#E2407A", "#e9b7f2", "#ffffff"];

// Posições sorteadas com semente fixa: iguais no servidor e no navegador, então os balões
// já vêm na primeira pintura da página e a animação começa na hora.
function sorteio(semente: number) {
  let t = semente;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const R = sorteio(2026);
const BALOES = Array.from({ length: 22 }, (_, i) => ({
  left: R() * 100,
  s: 40 + R() * 60,
  c: CORES[i % CORES.length],
  d: 3 + R() * 2.5,
  w: R() * 1.2,
  x: (R() - 0.5) * 160,
  r: (R() - 0.5) * 40,
}));
const CONFETES = Array.from({ length: 40 }, (_, i) => ({
  left: R() * 100,
  c: CORES[i % 6],
  d: 2.5 + R() * 2,
  w: 1.2 + R() * 1.5,
  x: (R() - 0.5) * 200,
}));
const fmt = (n: number) => n.toFixed(2);

// Contorno exato do logo (traçado do PNG): por ele corre a fita de LED, como numa fachada.
const CONTORNO =
  "M1032.0,109.0 1012.0,94.2 1004.0,90.6 985.0,84.8 976.0,83.0 962.0,83.0 942.0,88.4 935.0,89.0 931.0,87.8 916.0,78.2 898.0,72.8 874.0,72.0 867.0,73.0 864.0,72.2 859.4,68.0 850.4,50.0 839.0,35.0 823.0,22.4 813.0,18.6 796.0,15.0 782.0,14.0 765.0,17.6 742.0,27.6 738.0,28.0 734.0,26.6 720.0,14.6 709.0,8.2 690.0,3.0 676.0,2.0 653.0,7.6 636.0,16.6 629.0,22.0 617.0,34.0 608.0,47.0 601.0,50.6 592.0,49.2 573.0,43.6 540.0,38.0 499.0,37.0 494.0,38.0 468.0,38.0 428.0,43.0 380.0,55.6 339.0,70.2 316.0,81.2 271.0,105.6 244.0,126.0 217.0,132.8 206.0,131.0 196.0,134.4 191.6,139.0 188.4,145.0 186.0,158.0 186.0,174.0 183.8,180.0 175.0,187.0 159.0,203.0 127.6,242.0 102.6,280.0 89.2,304.0 76.6,331.0 74.4,340.0 69.6,351.0 55.8,398.0 51.0,426.0 50.0,439.0 44.0,445.4 32.0,453.0 18.6,467.0 10.2,481.0 6.2,490.0 2.0,507.0 3.0,532.0 8.2,549.0 13.4,559.0 22.0,570.0 40.0,584.0 43.0,590.0 41.6,596.0 32.0,606.0 24.2,617.0 15.6,638.0 13.0,653.0 14.0,659.0 13.0,668.0 15.6,679.0 22.2,696.0 36.0,715.0 47.0,725.4 57.0,731.8 76.0,740.4 81.0,746.0 82.6,754.0 90.4,770.0 90.4,773.0 83.8,787.0 83.0,800.0 85.2,808.0 92.6,821.0 93.0,826.0 91.0,838.0 94.4,848.0 98.0,851.6 102.0,853.6 108.0,855.0 114.0,854.2 119.6,850.8 125.0,842.2 130.0,840.0 136.0,842.0 155.0,854.8 178.0,862.4 190.6,878.0 192.4,882.0 193.0,897.0 194.6,905.0 196.6,909.0 209.0,919.0 214.6,929.0 217.0,931.4 224.0,934.0 231.0,933.4 235.0,931.4 242.2,923.0 245.0,911.0 243.4,904.0 238.6,894.0 238.6,891.0 243.0,884.0 247.0,881.2 251.0,880.0 256.8,883.0 269.2,901.0 270.4,907.0 269.0,917.0 271.2,924.0 274.0,928.0 278.0,931.0 283.0,932.6 287.0,932.2 293.0,929.6 305.4,913.0 309.4,905.0 310.0,896.0 308.0,888.0 308.8,882.0 317.0,872.0 323.0,869.0 328.0,869.6 362.0,883.4 415.0,899.2 477.0,909.0 504.0,911.0 526.0,911.0 531.0,910.0 561.0,910.0 591.0,906.0 623.0,900.2 638.0,896.4 687.0,880.4 725.0,863.8 759.0,842.0 767.6,833.0 771.2,825.0 782.0,808.0 797.0,799.4 805.0,791.8 822.0,780.0 846.0,757.0 870.0,730.0 876.0,727.0 880.0,728.4 883.2,732.0 885.0,739.0 884.4,742.0 845.2,816.0 843.0,823.0 843.0,830.0 844.0,834.0 848.0,840.0 854.0,844.2 860.0,846.4 874.0,849.0 890.0,849.0 900.0,847.2 914.0,842.2 928.0,833.2 950.0,824.4 954.4,820.0 958.4,812.0 959.0,802.0 948.0,733.0 948.0,727.0 953.0,693.0 953.0,681.0 950.4,665.0 948.0,657.0 948.0,653.0 950.0,649.2 955.0,647.0 961.0,650.0 967.4,658.0 986.2,698.0 1006.4,727.0 1010.6,735.0 1011.0,745.0 1000.0,825.0 1000.0,838.0 1002.0,844.0 1005.0,847.6 1010.0,850.8 1024.0,855.0 1045.0,855.0 1061.0,851.4 1071.0,846.4 1080.4,837.0 1087.0,822.0 1095.8,806.0 1098.0,799.0 1098.0,789.0 1096.4,781.0 1091.4,767.0 1079.2,743.0 1071.6,722.0 1070.0,715.0 1069.0,694.0 1064.4,670.0 1056.8,652.0 1049.4,640.0 1036.6,626.0 1030.6,612.0 1029.0,602.0 1030.0,533.0 1024.4,507.0 1013.8,485.0 1012.6,478.0 1016.0,472.0 1047.0,450.0 1063.0,434.0 1072.4,421.0 1076.4,413.0 1077.6,405.0 1076.2,397.0 1073.0,389.0 1065.2,377.0 1063.6,370.0 1065.4,366.0 1073.8,355.0 1079.2,339.0 1080.0,316.0 1084.0,296.0 1084.0,281.0 1082.0,263.0 1078.0,244.0 1073.0,193.0 1067.4,167.0 1060.8,150.0 1050.4,131.0 1039.0,116.0Z";

// "Bem-vindo à festa!" em contorno vetorial (Poppins Bold), aceso como fita de LED.
const BEM_VINDO =
  "M124.4 171.8Q124.4 189.4 112.1 199.7Q99.8 210 77.8 210H12.4V69.6H75.6Q97 69.6 109.1 79.4Q121.2 89.2 121.2 106Q121.2 118.4 114.7 126.6Q108.2 134.8 97.4 138Q109.6 140.6 117 150.1Q124.4 159.6 124.4 171.8ZM46.6 126.4H69Q77.4 126.4 81.9 122.7Q86.4 119 86.4 111.8Q86.4 104.6 81.9 100.8Q77.4 97 69 97H46.6ZM89.8 167.2Q89.8 159.8 84.9 155.6Q80 151.4 71.4 151.4H46.6V182.4H71.8Q80.4 182.4 85.1 178.5Q89.8 174.6 89.8 167.2ZM248.8 162.4H171.4Q172.2 172.8 178.1 178.3Q184 183.8 192.6 183.8Q205.4 183.8 210.4 173H246.8Q244 184 236.7 192.8Q229.4 201.6 218.4 206.6Q207.4 211.6 193.8 211.6Q177.4 211.6 164.6 204.6Q151.8 197.6 144.6 184.6Q137.4 171.6 137.4 154.2Q137.4 136.8 144.5 123.8Q151.6 110.8 164.4 103.8Q177.2 96.8 193.8 96.8Q210 96.8 222.6 103.6Q235.2 110.4 242.3 123Q249.4 135.6 249.4 152.4Q249.4 157.2 248.8 162.4ZM214.4 143.4Q214.4 134.6 208.4 129.4Q202.4 124.2 193.4 124.2Q184.8 124.2 178.9 129.2Q173 134.2 171.6 143.4ZM455.2 144.8V210H421.2V149.4Q421.2 138.6 415.5 132.7Q409.8 126.8 399.8 126.8Q389.8 126.8 384.1 132.7Q378.4 138.6 378.4 149.4V210H344.4V149.4Q344.4 138.6 338.7 132.7Q333 126.8 323 126.8Q313 126.8 307.3 132.7Q301.6 138.6 301.6 149.4V210H267.4V98.4H301.6V112.4Q306.8 105.4 315.2 101.3Q323.6 97.2 334.2 97.2Q346.8 97.2 356.7 102.6Q366.6 108 372.2 118Q378 108.8 388 103Q398 97.2 409.8 97.2Q430.6 97.2 442.9 109.8Q455.2 122.4 455.2 144.8ZM565.2 125.6V154H477.2V125.6ZM645.4 178 669.6 98.4H706L666.4 210H624.2L584.6 98.4H621.2ZM717.2 68.4Q717.2 60.4 722.9 55.1Q728.6 49.8 737.6 49.8Q746.4 49.8 752.1 55.1Q757.8 60.4 757.8 68.4Q757.8 76.2 752.1 81.5Q746.4 86.8 737.6 86.8Q728.6 86.8 722.9 81.5Q717.2 76.2 717.2 68.4ZM754.6 98.4V210H720.4V98.4ZM890.4 144.8V210H856.4V149.4Q856.4 138.2 850.6 132Q844.8 125.8 835 125.8Q825.2 125.8 819.4 132Q813.6 138.2 813.6 149.4V210H779.4V98.4H813.6V113.2Q818.8 105.8 827.6 101.5Q836.4 97.2 847.4 97.2Q867 97.2 878.7 109.9Q890.4 122.6 890.4 144.8ZM956.6 96.8Q967.6 96.8 976.7 101.4Q985.8 106 991 113.8V62H1025.2V210H991V194Q986.2 202 977.3 206.8Q968.4 211.6 956.6 211.6Q942.8 211.6 931.6 204.5Q920.4 197.4 913.9 184.3Q907.4 171.2 907.4 154Q907.4 136.8 913.9 123.8Q920.4 110.8 931.6 103.8Q942.8 96.8 956.6 96.8ZM966.6 126.6Q956.4 126.6 949.3 133.9Q942.2 141.2 942.2 154Q942.2 166.8 949.3 174.3Q956.4 181.8 966.6 181.8Q976.8 181.8 983.9 174.4Q991 167 991 154.2Q991 141.4 983.9 134Q976.8 126.6 966.6 126.6ZM1043.2 154.2Q1043.2 137 1050.8 123.9Q1058.4 110.8 1071.6 103.8Q1084.8 96.8 1101.2 96.8Q1117.6 96.8 1130.8 103.8Q1144 110.8 1151.6 123.9Q1159.2 137 1159.2 154.2Q1159.2 171.4 1151.5 184.5Q1143.8 197.6 1130.5 204.6Q1117.2 211.6 1100.8 211.6Q1084.4 211.6 1071.3 204.6Q1058.2 197.6 1050.7 184.6Q1043.2 171.6 1043.2 154.2ZM1124.4 154.2Q1124.4 140.8 1117.7 133.6Q1111 126.4 1101.2 126.4Q1091.2 126.4 1084.6 133.5Q1078 140.6 1078 154.2Q1078 167.6 1084.5 174.8Q1091 182 1100.8 182Q1110.6 182 1117.5 174.8Q1124.4 167.6 1124.4 154.2ZM1262.2 96.8Q1274 96.8 1282.9 101.6Q1291.8 106.4 1296.6 114.2V98.4H1330.8V210H1296.6V194.2Q1291.6 202 1282.7 206.8Q1273.8 211.6 1262 211.6Q1248.4 211.6 1237.2 204.5Q1226 197.4 1219.5 184.3Q1213 171.2 1213 154Q1213 136.8 1219.5 123.8Q1226 110.8 1237.2 103.8Q1248.4 96.8 1262.2 96.8ZM1272.2 126.6Q1262 126.6 1254.9 133.9Q1247.8 141.2 1247.8 154Q1247.8 166.8 1254.9 174.3Q1262 181.8 1272.2 181.8Q1282.4 181.8 1289.5 174.4Q1296.6 167 1296.6 154.2Q1296.6 141.4 1289.5 134Q1282.4 126.6 1272.2 126.6ZM1299.2 67.2V90.8L1251 70.6V44ZM1454 126.8H1435.6V210H1401.4V126.8H1389V98.4H1401.4V95.2Q1401.4 74.6 1413.2 63.9Q1425 53.2 1447.8 53.2Q1451.6 53.2 1453.4 53.4V82.4Q1443.6 81.8 1439.6 85.2Q1435.6 88.6 1435.6 97.4V98.4H1454ZM1574.6 162.4H1497.2Q1498 172.8 1503.9 178.3Q1509.8 183.8 1518.4 183.8Q1531.2 183.8 1536.2 173H1572.6Q1569.8 184 1562.5 192.8Q1555.2 201.6 1544.2 206.6Q1533.2 211.6 1519.6 211.6Q1503.2 211.6 1490.4 204.6Q1477.6 197.6 1470.4 184.6Q1463.2 171.6 1463.2 154.2Q1463.2 136.8 1470.3 123.8Q1477.4 110.8 1490.2 103.8Q1503 96.8 1519.6 96.8Q1535.8 96.8 1548.4 103.6Q1561 110.4 1568.1 123Q1575.2 135.6 1575.2 152.4Q1575.2 157.2 1574.6 162.4ZM1540.2 143.4Q1540.2 134.6 1534.2 129.4Q1528.2 124.2 1519.2 124.2Q1510.6 124.2 1504.7 129.2Q1498.8 134.2 1497.4 143.4ZM1587.2 173.4H1621Q1621.6 179.2 1626.4 182.8Q1631.2 186.4 1638.2 186.4Q1644.6 186.4 1648.1 183.9Q1651.6 181.4 1651.6 177.4Q1651.6 172.6 1646.6 170.3Q1641.6 168 1630.4 165.2Q1618.4 162.4 1610.4 159.3Q1602.4 156.2 1596.6 149.5Q1590.8 142.8 1590.8 131.4Q1590.8 121.8 1596.1 113.9Q1601.4 106 1611.7 101.4Q1622 96.8 1636.2 96.8Q1657.2 96.8 1669.3 107.2Q1681.4 117.6 1683.2 134.8H1651.6Q1650.8 129 1646.5 125.6Q1642.2 122.2 1635.2 122.2Q1629.2 122.2 1626 124.5Q1622.8 126.8 1622.8 130.8Q1622.8 135.6 1627.9 138Q1633 140.4 1643.8 142.8Q1656.2 146 1664 149.1Q1671.8 152.2 1677.7 159.1Q1683.6 166 1683.8 177.6Q1683.8 187.4 1678.3 195.1Q1672.8 202.8 1662.5 207.2Q1652.2 211.6 1638.6 211.6Q1624 211.6 1612.6 206.6Q1601.2 201.6 1594.6 192.9Q1588 184.2 1587.2 173.4ZM1767 181V210H1749.6Q1731 210 1720.6 200.9Q1710.2 191.8 1710.2 171.2V126.8H1696.6V98.4H1710.2V71.2H1744.4V98.4H1766.8V126.8H1744.4V171.6Q1744.4 176.6 1746.8 178.8Q1749.2 181 1754.8 181ZM1828.4 96.8Q1840.2 96.8 1849.1 101.6Q1858 106.4 1862.8 114.2V98.4H1897V210H1862.8V194.2Q1857.8 202 1848.9 206.8Q1840 211.6 1828.2 211.6Q1814.6 211.6 1803.4 204.5Q1792.2 197.4 1785.7 184.3Q1779.2 171.2 1779.2 154Q1779.2 136.8 1785.7 123.8Q1792.2 110.8 1803.4 103.8Q1814.6 96.8 1828.4 96.8ZM1838.4 126.6Q1828.2 126.6 1821.1 133.9Q1814 141.2 1814 154Q1814 166.8 1821.1 174.3Q1828.2 181.8 1838.4 181.8Q1848.6 181.8 1855.7 174.4Q1862.8 167 1862.8 154.2Q1862.8 141.4 1855.7 134Q1848.6 126.6 1838.4 126.6ZM1966.8 64.6 1962.8 160.4H1933.8L1929.8 64.6ZM1928.4 193.2Q1928.4 185.2 1934.1 179.8Q1939.8 174.4 1948.8 174.4Q1957.6 174.4 1963.3 179.8Q1969 185.2 1969 193.2Q1969 201 1963.3 206.3Q1957.6 211.6 1948.8 211.6Q1939.8 211.6 1934.1 206.3Q1928.4 201 1928.4 193.2Z";

export function SplashScreen({ cidade }: { cidade: string }) {
  const [visivel, setVisivel] = useState(() => !jaMostrou);
  const [saindo, setSaindo] = useState(false);

  useEffect(() => {
    if (!visivel) return;
    jaMostrou = true;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fechar = window.setTimeout(() => setSaindo(true), reduz ? 600 : 3400);
    return () => window.clearTimeout(fechar);
  }, [visivel]);

  useEffect(() => {
    if (!saindo) return;
    const t = window.setTimeout(() => setVisivel(false), 800);
    return () => window.clearTimeout(t);
  }, [saindo]);

  if (!visivel) return null;

  return (
    <div
      className={`mv-splash${saindo ? " out" : ""}`}
      aria-hidden="true"
      onClick={() => setSaindo(true)}
    >
      <style>{`
        .mv-splash{position:fixed;inset:0;z-index:300;background:radial-gradient(circle at 50% 42%,#fff 0,#eef3ff 45%,#d6e3ff 100%);display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;transition:opacity .5s .15s,visibility .5s .15s;animation:mvSpSafe .5s 5s forwards}
        .mv-splash.out{opacity:0;visibility:hidden}
        .mv-splash.out>*{animation:none!important;opacity:0!important;transition:opacity .25s}
        @keyframes mvSpSafe{to{opacity:0;visibility:hidden}}
        .mv-splash .bl{position:absolute;bottom:-200px;width:var(--s);aspect-ratio:.84;border-radius:50% 50% 47% 47%/56% 56% 44% 44%;background:radial-gradient(ellipse 20% 13% at 31% 24%,rgba(255,255,255,.95),rgba(255,255,255,0) 100%),radial-gradient(ellipse 6% 4% at 47% 16%,rgba(255,255,255,.75),rgba(255,255,255,0) 100%),radial-gradient(ellipse 30% 18% at 62% 86%,rgba(255,255,255,.22),rgba(255,255,255,0) 100%),radial-gradient(circle at 36% 30%,color-mix(in srgb,var(--c) 45%,#fff) 0%,var(--c) 42%,color-mix(in srgb,var(--c) 70%,#1f2a44) 100%);box-shadow:inset calc(var(--s)*-.08) calc(var(--s)*-.12) calc(var(--s)*.22) rgba(20,30,70,.22),0 calc(var(--s)*.12) calc(var(--s)*.25) calc(var(--s)*-.1) rgba(20,30,70,.15);animation:mvUp var(--d) cubic-bezier(.3,.1,.3,1) var(--w) forwards}
        .mv-splash .bl::before{content:"";position:absolute;left:50%;top:97%;width:calc(var(--s)*.16);height:calc(var(--s)*.1);transform:translateX(-50%);background:color-mix(in srgb,var(--c) 78%,#1f2a44);clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:2px}
        .mv-splash .bl::after{content:"";position:absolute;left:50%;top:calc(97% + var(--s)*.1);width:20px;height:calc(var(--s)*1.3);transform:translateX(-50%);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 120' preserveAspectRatio='none'%3E%3Cpath d='M10 0c-8 10 8 20 0 30s8 20 0 30-8 20 0 30 8 20 0 30' fill='none' stroke='%23d4ac4e' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E") center/100% 100% no-repeat;opacity:.9}
        @keyframes mvUp{to{transform:translate(var(--x),-135vh) rotate(var(--r))}}
        .mv-splash .conf{position:absolute;width:8px;height:14px;border-radius:2px;top:-20px;animation:mvFall var(--d) linear var(--w) forwards}
        @keyframes mvFall{to{transform:translate(var(--x),110vh) rotate(720deg)}}
        .mv-splash .c{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:1rem;text-align:center}
        .mv-splash .sp-logo{position:relative;width:min(420px,78vw,52vh);animation:mvPop .9s cubic-bezier(.3,1.5,.5,1) .4s both}
        .mv-splash .sp-logo img{position:relative;display:block;width:100%;height:auto;filter:drop-shadow(0 18px 30px rgba(47,95,208,.25))}
        .mv-splash .sp-led{color:#ff4f93;animation:mvCor 6s linear 1.6s infinite}
        @keyframes mvCor{0%,100%{color:#ff4f93}25%{color:#4f7df0}50%{color:#38d6b0}75%{color:#ffc93c}}
        .mv-splash .sp-neon{position:absolute;left:-3.636%;top:-4.269%;width:107.27%;height:108.54%;overflow:visible;pointer-events:none;opacity:0;filter:drop-shadow(0 0 2px currentColor) drop-shadow(0 0 7px currentColor) drop-shadow(0 0 16px currentColor) drop-shadow(0 0 30px currentColor);animation:mvLiga 1s steps(1) .7s forwards}
        .mv-splash .tubo{fill:none;stroke:currentColor;stroke-width:18;stroke-linejoin:round}
        .mv-splash .nucleo{fill:none;stroke:#fff;stroke-width:6;stroke-linejoin:round}
        .mv-splash .sp-frase{width:min(520px,86vw);opacity:0;animation:mvLiga 1s steps(1) 1.2s forwards}
        .mv-splash .sp-frase svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 0 2px currentColor) drop-shadow(0 0 6px currentColor) drop-shadow(0 0 14px currentColor) drop-shadow(0 0 26px currentColor)}
        .mv-splash .sp-frase .letra{fill:#fff;stroke:currentColor;stroke-width:14;stroke-linejoin:round;paint-order:stroke}
        @keyframes mvLiga{0%{opacity:0}12%{opacity:1}20%{opacity:.15}30%{opacity:1}38%{opacity:.4}46%,100%{opacity:1}}
        .mv-splash .sp-blur{position:absolute;inset:0;z-index:1;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:rgba(238,243,255,.12);pointer-events:none}
        @keyframes mvPop{from{transform:scale(.6);opacity:0}}
        @keyframes mvFd{to{opacity:1}}
        .mv-splash .sp-by{position:absolute;left:50%;bottom:max(4.5vh,22px);z-index:3;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.35rem;opacity:0;animation:mvFd .9s ease .9s forwards;pointer-events:none}
        .mv-splash .sp-by span{font-family:var(--font-sans,Poppins,sans-serif);font-size:.72rem;letter-spacing:.08em;color:#111}
        .mv-splash .sp-by img{width:min(120px,32vw);height:auto}
        @media (prefers-reduced-motion:reduce){.mv-splash *{animation:none!important}.mv-splash .sp-by,.mv-splash .sp-neon,.mv-splash .sp-frase{opacity:1}}
      `}</style>
      {BALOES.map((b, i) => (
        <i
          key={`b${i}`}
          className="bl"
          style={
            {
              left: `${fmt(b.left)}%`,
              "--s": `${fmt(b.s)}px`,
              "--c": b.c,
              "--d": `${fmt(b.d)}s`,
              "--w": `${fmt(b.w)}s`,
              "--x": `${fmt(b.x)}px`,
              "--r": `${fmt(b.r)}deg`,
            } as React.CSSProperties
          }
        />
      ))}
      {CONFETES.map((c, i) => (
        <i
          key={`c${i}`}
          className="conf"
          style={
            {
              left: `${fmt(c.left)}%`,
              background: c.c,
              "--d": `${fmt(c.d)}s`,
              "--w": `${fmt(c.w)}s`,
              "--x": `${fmt(c.x)}px`,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="sp-blur" />
      <div className="c sp-led">
        <div className="sp-logo">
          <svg className="sp-neon" viewBox="-40 -40 1180 1017" aria-hidden="true">
            <path className="tubo" d={CONTORNO} />
            <path className="nucleo" d={CONTORNO} />
          </svg>
          <picture>
            <source srcSet="/mv-imagens/logo-mv.webp" type="image/webp" />
            <img
              src="/mv-imagens/logo-mv.png"
              alt={`MV Decorações - ${cidade}`}
              width={1100}
              height={937}
            />
          </picture>
        </div>
        <div className="sp-frase">
          <svg viewBox="-10 22 2000 214" role="img" aria-label="Bem-vindo à festa!">
            <path className="letra" d={BEM_VINDO} />
          </svg>
        </div>
      </div>
      <div className="sp-by">
        <span>Por</span>
        <img
          src="/mv-imagens/aper-consultoria-preto.png"
          alt="APER Consultoria"
          width={600}
          height={321}
        />
      </div>
    </div>
  );
}
