// RMD calculator logic, as delivered in rmd-calculator.zip (index.html), unchanged.
// It drives the static markup in rmd-calculator/index.html by element id.
// F: IRS Uniform Lifetime Table (Pub. 590-B, Table III) from age 73.
// J: IRS Joint Life and Last Survivor Table (Table II). I: Single Life Table (Table I).
const F=[26.5,25.5,24.6,23.7,22.9,22,21.1,20.2,19.4,18.5,17.7,16.8,16,15.2,14.4,13.7,12.9,12.2,11.5,10.8,10.1,9.5,8.9,8.4,7.8,7.3,6.8,6.4,6,5.6,5.2,4.9,4.6,4.3,4.1,3.9,3.7,3.5,3.4,3.3,3.1,3,2.9,2.8,2.7,2.5,2.3,2];
// IRS Table II (Pub. 590-B, 2025): one row per owner age from 73, spouse age from 20, in tenths
const J=[[651,642,632,622,612,603,593,584,574,564,555,545,536,526,517,507,498,488,479,469,460,451,441,432,423,414,404,395,386,377,368,360,351,342,334,326,317,309,301,294,286,279,272],[651,641,632,622,612,603,593,583,574,564,555,545,536,526,517,507,498,488,479,469,460,450,441,432,422,413,404,395,386,377,368,359,350,341,333,324,316,308,300,292,284,277,270,262],[651,641,632,622,612,603,593,583,574,564,555,545,535,526,516,507,497,488,478,469,459,450,441,431,422,413,403,394,385,376,367,358,349,341,332,324,315,307,299,291,283,275,268,261,253],[651,641,632,622,612,602,593,583,574,564,554,545,535,526,516,507,497,488,478,469,459,450,440,431,422,412,403,394,385,375,366,357,349,340,331,323,314,306,298,290,282,274,266,259,252,244],[651,641,631,622,612,602,593,583,573,564,554,545,535,526,516,507,497,488,478,469,459,450,440,431,421,412,403,393,384,375,366,357,348,339,330,322,313,305,297,288,280,273,265,257,250,243,235],[651,641,631,622,612,602,593,583,573,564,554,545,535,526,516,506,497,487,478,468,459,449,440,430,421,412,402,393,384,375,365,356,347,339,330,321,312,304,296,287,279,271,264,256,248,241,234,227],[651,641,631,622,612,602,593,583,573,564,554,545,535,525,516,506,497,487,478,468,459,449,440,430,421,411,402,393,383,374,365,356,347,338,329,320,312,303,295,287,278,270,262,255,247,239,232,225,218],[651,641,631,621,612,602,592,583,573,564,554,544,535,525,516,506,497,487,478,468,459,449,439,430,421,411,402,392,383,374,365,355,346,337,329,320,311,303,294,286,278,269,261,253,246,238,231,223,216,209],[651,641,631,621,612,602,592,583,573,564,554,544,535,525,516,506,497,487,477,468,458,449,439,430,420,411,401,392,383,373,364,355,346,337,328,319,311,302,293,285,277,269,260,252,245,237,229,222,215,207,200],[651,641,631,621,612,602,592,583,573,563,554,544,535,525,516,506,497,487,477,468,458,449,439,430,420,411,401,392,383,373,364,355,346,337,328,319,310,301,293,284,276,268,260,252,244,236,228,221,213,206,199,192],[651,641,631,621,612,602,592,583,573,563,554,544,535,525,516,506,496,487,477,468,458,449,439,430,420,411,401,392,382,373,364,354,345,336,327,318,310,301,292,284,275,267,259,251,243,235,227,220,212,205,197,190,183],[651,641,631,621,612,602,592,583,573,563,554,544,535,525,515,506,496,487,477,468,458,449,439,429,420,410,401,392,382,373,363,354,345,336,327,318,309,300,292,283,275,267,258,250,242,234,226,219,211,204,196,189,182,175],[651,641,631,621,612,602,592,583,573,563,554,544,535,525,515,506,496,487,477,468,458,448,439,429,420,410,401,391,382,373,363,354,345,336,327,318,309,300,291,283,274,266,258,250,241,233,226,218,210,203,195,188,181,174,167],[651,641,631,621,611,602,592,582,573,563,554,544,535,525,515,506,496,487,477,467,458,448,439,429,420,410,401,391,382,372,363,354,345,335,326,317,309,300,291,282,274,266,257,249,241,233,225,217,209,202,194,187,179,172,165,159],[650,641,631,621,611,602,592,582,573,563,554,544,534,525,515,506,496,487,477,467,458,448,439,429,420,410,401,391,382,372,363,354,344,335,326,317,308,299,291,282,274,265,257,249,240,232,224,216,209,201,193,186,178,171,164,157,151],[650,641,631,621,611,602,592,582,573,563,554,544,534,525,515,506,496,487,477,467,458,448,439,429,420,410,400,391,382,372,363,353,344,335,326,317,308,299,290,282,273,265,256,248,240,232,224,216,208,200,192,185,177,170,163,156,149,143],[650,641,631,621,611,602,592,582,573,563,554,544,534,525,515,506,496,487,477,467,458,448,439,429,419,410,400,391,381,372,363,353,344,335,326,317,308,299,290,282,273,264,256,248,240,231,223,215,207,200,192,184,177,169,162,155,148,142,135],[650,641,631,621,611,602,592,582,573,563,554,544,534,525,515,506,496,486,477,467,458,448,439,429,419,410,400,391,381,372,363,353,344,335,326,317,308,299,290,281,273,264,256,247,239,231,223,215,207,199,191,184,176,169,161,154,148,141,134,128],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,439,429,419,410,400,391,381,372,362,353,344,335,325,316,307,299,290,281,273,264,256,247,239,231,223,215,207,199,191,183,175,168,161,153,146,140,133,127,121],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,344,335,325,316,307,298,290,281,272,264,255,247,239,230,222,214,206,198,190,183,175,167,160,153,146,139,132,126,119,114],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,344,334,325,316,307,298,290,281,272,264,255,247,238,230,222,214,206,198,190,182,174,167,159,152,145,138,131,125,119,113,107],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,344,334,325,316,307,298,289,281,272,263,255,247,238,230,222,214,206,198,190,182,174,166,159,152,144,137,131,124,118,112,106,100],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,344,334,325,316,307,298,289,281,272,263,255,246,238,230,222,214,206,197,189,182,174,166,159,151,144,137,130,123,117,111,105,99,94],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,343,334,325,316,307,298,289,280,272,263,255,246,238,230,222,213,205,197,189,181,174,166,158,151,143,136,129,123,116,110,104,99,93,88],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,343,334,325,316,307,298,289,280,272,263,255,246,238,230,221,213,205,197,189,181,173,166,158,150,143,136,129,122,116,110,104,98,92,87,83],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,343,334,325,316,307,298,289,280,272,263,255,246,238,229,221,213,205,197,189,181,173,165,158,150,143,136,129,122,115,109,103,97,92,87,82,77],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,391,381,372,362,353,343,334,325,316,307,298,289,280,272,263,254,246,238,229,221,213,205,197,189,181,173,165,157,150,143,135,128,122,115,109,102,97,91,86,81,76,72],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,238,229,221,213,205,197,189,181,173,165,157,150,142,135,128,121,115,108,102,96,91,85,80,76,72,68],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,238,229,221,213,205,197,189,181,173,165,157,150,142,135,128,121,114,108,102,96,90,85,80,75,71,67,63],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,506,496,486,477,467,458,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,197,188,180,173,165,157,149,142,135,128,121,114,108,101,96,90,85,80,75,70,66,63,59],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,458,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,173,165,157,149,142,135,128,121,114,107,101,95,90,84,79,74,70,66,62,59,55],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,458,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,172,165,157,149,142,135,127,120,114,107,101,95,89,84,79,74,70,66,62,58,55,52],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,172,165,157,149,142,134,127,120,114,107,101,95,89,84,79,74,69,65,61,58,54,51,49],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,172,165,157,149,142,134,127,120,114,107,101,95,89,84,79,74,69,65,61,58,54,51,48,46],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,172,165,157,149,142,134,127,120,114,107,101,95,89,84,79,74,69,65,61,58,54,51,48,46,43],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,205,196,188,180,172,165,157,149,142,134,127,120,114,107,101,95,89,84,78,74,69,65,61,57,54,51,48,45,43,41],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,142,134,127,120,113,107,101,95,89,84,78,74,69,65,61,57,54,51,48,45,43,41,39],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,142,134,127,120,113,107,101,95,89,83,78,74,69,65,61,57,54,51,48,45,43,41,39,37],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,142,134,127,120,113,107,101,95,89,83,78,73,69,65,61,57,54,51,48,45,43,41,39,37,35],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,142,134,127,120,113,107,101,95,89,83,78,73,69,65,61,57,54,51,48,45,43,40,38,37,35,34],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,142,134,127,120,113,107,100,94,89,83,78,73,69,64,61,57,53,50,47,45,42,40,38,36,35,34,32],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,141,134,127,120,113,107,100,94,89,83,78,73,69,64,60,57,53,50,47,44,42,40,38,36,35,33,32,31],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,157,149,141,134,127,120,113,107,100,94,88,83,78,73,68,64,60,56,53,50,47,44,42,40,38,36,34,33,32,31,30],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,213,204,196,188,180,172,164,156,149,141,134,127,120,113,106,100,94,88,83,77,73,68,64,60,56,52,49,46,44,41,39,37,35,33,32,31,30,29,28],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,246,237,229,221,212,204,196,188,180,172,164,156,149,141,134,127,120,113,106,100,94,88,82,77,72,68,63,59,55,52,49,46,43,40,38,36,34,33,31,30,29,28,27,27],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,263,254,245,237,229,221,212,204,196,188,180,172,164,156,149,141,134,126,119,113,106,100,93,88,82,77,72,67,63,58,55,51,48,45,42,39,37,35,33,31,30,28,27,26,26,25,25],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,307,298,289,280,271,262,254,245,237,229,221,212,204,196,188,180,172,164,156,148,141,134,126,119,112,106,99,93,87,82,76,71,66,62,58,54,50,47,44,41,38,36,33,31,29,28,26,25,24,24,23,23,23],[650,641,631,621,611,602,592,582,573,563,553,544,534,525,515,505,496,486,477,467,457,448,438,429,419,410,400,390,381,371,362,353,343,334,325,316,306,298,289,280,271,262,254,245,237,229,220,212,204,196,188,180,172,164,156,148,141,133,126,119,112,105,99,93,87,81,76,71,66,61,57,53,49,46,43,40,37,34,32,30,28,26,25,23,22,21,21,21,20,20]];
const factor=a=>F[Math.min(a,120)-73];
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const $=id=>document.getElementById(id);
const red=n=>`<b class="amt">${usd(n)}</b>`;
function update(){
  const year=new Date().getFullYear(), age=Math.floor(+$('age').value), bal=Math.max(0,+$('bal').value||0);
  const start=year-age>=1960?75:73;
  // spouse slider runs from 0 to 10 years under your age
  const sar=$('sa'), cap=Math.max(0,age-10);
  sar.max=cap;
  const sab=sar.nextElementSibling;
  if(sab&&sab.tagName==='INPUT'){sab.max=cap;if(document.activeElement!==sab)sab.value=sar.value;}
  delete $('out').dataset.d;
  $('two').hidden=true;$('perq').hidden=true;$('pertext').textContent='';$('jmsg').textContent='';$('agev').textContent=age;$('balv').textContent=usd(bal);
  if(!age||age>125){$('out').textContent='—';$('why').textContent='Enter an age up to 125.';}
  else if(age<start){$('out').textContent=usd(0);$('why').textContent=`No RMD yet. Yours start at age ${start}, in ${year-age+start}.`;}
  else{
    const sa=+$('sa').value, eligible=picked('married')==='yes'&&picked('gap')==='yes'&&picked('spouse')==='yes'&&age-sa>10&&sa>=20;
    const joint=eligible&&picked('table')==='yes', jd=eligible?J[age-73][sa-20]/10:0, d=joint?jd:factor(age);
    $('jmsg').innerHTML=joint?`Using Table II for ages ${age} and ${sa}: ${jd.toFixed(1)}.`:eligible?`The figure above uses the standard table. Table II would give ${jd.toFixed(1)} and a lower minimum, ${red(bal/jd)}.`:'';
    const r=bal/d;
    $('out').textContent=usd(r);
    $('out').dataset.d=d;
    $('perq').hidden=false;
    const n=+picked('per');
    if(n)$('pertext').innerHTML=`About ${red(r/n)} a ${n===12?'month':'quarter'}.`;
    $('why').textContent=`${usd(bal)} ÷ ${d.toFixed(1)} = ${(100/d).toFixed(2)}% of the balance.`+(age===start?` This is your first RMD, due by April 1, ${year+1}.`:` Due by December 31, ${year}.`);
    // second RMD: next year's divisor, assuming no growth and no other withdrawals
    const first=age===start, next=Math.min(age+1,120);
    const d2=joint&&age<120?J[next-73][sa+1-20]/10:joint?d:factor(next);
    const r2=(first?bal:Math.max(0,bal-r))/d2;
    $('two').hidden=false;
    $('twot').innerHTML=(first?`First RMD (for ${year}, due April 1, ${year+1}): ${red(r)}\nSecond RMD (for ${year+1}, due December 31, ${year+1}): about ${red(r2)}\nBoth taken in ${year+1}: about ${red(r+r2)}`:`${year} RMD: ${red(r)}\n${year+1} RMD: about ${red(r2)}\nTotal for the two years: about ${red(r+r2)}`)+`\nAssumes no investment gains or losses and no other withdrawals.`;
    $('twob').onclick=()=>{$('twot').hidden=!$('twot').hidden;};
  }
}
const picked=n=>document.querySelector(`input[name=${n}]:checked`)?.value;
const I=[84.6,83.7,82.8,81.8,80.8,79.8,78.8,77.9,76.9,75.9,74.9,73.9,72.9,71.9,70.9,69.9,69,68,67,66,65,64.1,63.1,62.1,61.1,60.2,59.2,58.2,57.3,56.3,55.3,54.4,53.4,52.5,51.5,50.5,49.6,48.6,47.7,46.7,45.7,44.8,43.8,42.9,41.9,41,40,39,38.1,37.1,36.2,35.3,34.3,33.4,32.5,31.6,30.6,29.8,28.9,28,27.1,26.2,25.4,24.5,23.7,22.9,22,21.2,20.4,19.6,18.8,18,17.2,16.4,15.6,14.8,14.1,13.3,12.6,11.9,11.2,10.5,9.9,9.3,8.7,8.1,7.6,7.1,6.6,6.1,5.7,5.3,4.9,4.6,4.3,4,3.7,3.4,3.2,3,2.8,2.6,2.5,2.3,2.2,2.1,2.1,2.1,2,2,2,2,2,1.9,1.9,1.8,1.8,1.6,1.4,1.1,1];
const single=a=>I[Math.max(0,Math.min(a,120))];
// Y this year, D year of death, A heir age this year, O owner age in year of death
function inherited(Y,D,rel,A,O,started,bal){
  const n=Y-D, at=A-n;
  if(n<0)return{msg:'Enter a date that is not in the future.'};
  if(n===0)return{msg:'No RMD based on your own age is due this year. If the owner had started RMDs, any part of this year\u2019s amount they had not taken is due by December 31.'};
  if(at<0)return{msg:'Check your age. It is too low for that date.'};
  if(rel==='entity')return{msg:'This page doesn\u2019t calculate RMDs for estates, charities or trusts. Ask a tax advisor.'};
  const old=D<2020;
  if(!old&&rel==='minor'&&at>=21)return{msg:'You were 21 or older when the owner died, so choose a different relationship.'};
  if(!old&&rel==='close'&&O-at>10)return{msg:'You are more than 10 years younger than the owner, so choose a different relationship.'};
  const all=why=>({amt:bal,msg:why});
  const stretch=(rel==='spouse'?single(A):single(at+1)-(n-1));
  const owner=started?single(O)-n:0, f=Math.round(Math.max(stretch,owner)*10)/10;
  let due='Take it by December 31, '+Y+'.';
  if(!old&&rel==='other'){
    const end=D+10;
    if(Y>=end)return all('The 10-year period has ended, so the whole account must come out'+(Y>end?' now. You may owe a penalty.':' by December 31, '+Y+'.'));
    if(!started)return{amt:0,msg:'No yearly RMD is required, but the whole account must be empty by December 31, '+end+'.'};
    due+=' The whole account must be empty by December 31, '+end+'.';
  }
  if(!old&&rel==='spouse'&&!started){
    const start=D-O>=1960?75:73;
    if(O+n<start)return{amt:0,msg:'No RMD yet. You can generally wait until '+(D-O+start)+', when the owner would have reached '+start+'.'};
  }
  if(!old&&rel==='minor'){
    const end=Y-A+31;
    if(Y>=end)return all('You have reached the year you turn 31, so the whole account must come out.');
    due+=' The whole account must be empty by December 31, '+end+'.';
  }
  if(f<=1)return all('The life expectancy period has run out, so the whole account must come out.');
  return{amt:bal/f,f,msg:due};
}
// equal yearly shares of what is left, never below that year's RMD, assuming no growth
function schedule(){
  $('schedq').hidden=true;$('sched').textContent='';
  const date=$('idate').value, rel=picked('rel')==='more'?picked('sub'):picked('rel');
  const st=picked('roth')==='yes'?'no':picked('started');
  if(!date||!rel||!st)return;
  const Y=new Date().getFullYear(), D=+date.slice(0,4), A=+$('ia').value, O=+$('io').value, at=A-(Y-D);
  if(D<2020||D>Y||at<0||A<=21)return; // no suggested schedule at 21 or younger
  const end=rel==='other'?D+10:rel==='minor'&&at<21?Y-A+31:0, from=Math.max(Y,D+1);
  if(end<=from)return;
  $('schedq').hidden=false;
  let left=+$('ib').value;
  if(picked('sched')!=='yes')return;
  const f=st==='yes'?inherited(from,D,rel,A+from-Y,O,true,left).f:0;
  // no $ sign inside the tables, so both fit side by side on a phone
  const num=n=>Math.round(n).toLocaleString('en-US'), bold=n=>`<b class="amt">${num(n)}</b>`;
  let rows='', mrows='', mleft=left, last=0;
  for(let y=from;y<=end;y++){
    const min=f?left/Math.max(1,f-(y-from)):0, take=y===end?left:Math.min(left,Math.max(min,left/(end-y+1)));
    left-=take;
    // minimum only: the yearly RMD, then everything left in the final year
    if(y===end)last=mleft;
    const need=y===end?mleft:f?mleft/Math.max(1,f-(y-from)):0;
    mleft-=need;
    mrows+=`<tr><td>${y}</td><td>${bold(need)}</td><td>${num(mleft)}</td></tr>`;
    rows+=`<tr><td>${y}</td><td>${bold(take)}</td><td>${num(left)}</td></tr>`;
  }
  const table=(name,body)=>`<div style="border:2px solid var(--mute);border-radius:6px;padding:6px 4px;background:var(--card)"><table style="width:100%;border-collapse:collapse;text-align:right;font-size:.64rem;letter-spacing:-.01em;font-variant-numeric:tabular-nums"><caption style="font-weight:700;text-align:left;font-size:.85rem;padding-bottom:4px">${name}</caption><thead><tr><th>Year</th><th>Take $</th><th>Left $</th></tr></thead><tbody>${body}</tbody></table></div>`;
  $('sched').innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:start;margin:10px -14px 0 -18px">${table('Minimum RMDs',mrows)}${table('Even withdrawals',rows)}</div><p><strong>Balance at the end of the 10th year (${end})</strong><br>Even withdrawals: ${red(left)}<br>Minimum RMDs: ${red(last)} must all be withdrawn by December 31, ${end}, leaving ${red(mleft)}.</p><p style="font-size:.82rem">Even withdrawals spread the balance equally, with each year at least the RMD. Assumes no investment gains or losses; with gains, later amounts will be higher. Your tax bracket may favor a different pattern.</p>`;
}
function calcInherited(){
  schedule();
  $('iniramsg').hidden=!(+$('inira').value>1);
  const A=+$('ia').value, O=+$('io').value, bal=+$('ib').value, rel=picked('rel')==='more'?picked('sub'):picked('rel'), st=picked('roth')==='yes'?'no':picked('started'), date=$('idate').value;
  $('relsub').hidden=picked('rel')!=='more';
  $('iav').textContent=A;$('iov').textContent=O;$('ibv').textContent=usd(bal);
  if(!date||!rel||!st){$('iout').textContent='\u2014';$('iwhy').textContent='Enter the date and answer each question above.';shares('iiras','isplit');return;}
  const r=inherited(new Date().getFullYear(),+date.slice(0,4),rel,A,O,st==='yes',bal);
  $('iout').textContent=r.amt===undefined?'\u2014':usd(r.amt);
  $('iwhy').textContent=(r.f?`${usd(bal)} \u00f7 ${r.f.toFixed(1)}. `:'')+r.msg;
  shares('iiras','isplit',r.amt===undefined?undefined:bal?r.amt/bal:0);
}
function ask(){
  split();
  const many=+$('nira').value>1;
  $('niramsg').hidden=!many;
  $('balq').textContent=many?'Total balance of all your IRAs and SEP IRAs on Dec 31 of the year before:':'Balance on Dec 31 of the year before:';
  calcInherited();
  const inherited=picked('inherited')==='yes'&&picked('roth')!=='yes';
  $('inhq').hidden=picked('roth')==='yes';
  $('inh').hidden=!inherited;
  $('idq').hidden=!inherited;
  const roth=picked('roth')==='yes';
  $('own').hidden=inherited||roth;
  $('startq').hidden=roth;
  $('rothbox').hidden=!roth||inherited;
  $('intro').hidden=$('notes').hidden=roth&&!inherited;
  $('res').hidden=inherited||picked('roth')==='yes';
  const married=picked('married')==='yes';
  const gap=married&&picked('gap')==='yes';
  $('gapq').hidden=!married;
  const young=+$('sa').value<20, close=$('age').value-$('sa').value<=10;
  $('gapmsg').hidden=!(gap&&(young||close));
  $('gapmsg').textContent=young?'Table II here starts at spouse age 20, so the standard table is shown. Your actual minimum would be lower; ask a tax advisor.':'These two ages are not more than 10 years apart, so the standard table applies.';
  $('spouseq').hidden=!gap;
  $('saq').hidden=!gap;
  $('sav').textContent=$('sa').value;
  $('joint').hidden=!(gap&&+$('sa').value>=20&&picked('spouse')==='yes'&&$('age').value-$('sa').value>10);
}
document.querySelectorAll('input').forEach(e=>e.addEventListener('input',()=>{update();ask();}));
update();ask();
document.querySelectorAll('input[type=range]').forEach(r=>{
  const money=r.id==='bal'||r.id==='ib', snap=+r.step||1, top=+r.max;
  const box=document.createElement('input');
  box.type='number';box.min=r.min;if(!money)box.max=r.max;box.value=r.value;box.inputMode='numeric';
  box.setAttribute('aria-label',r.closest('label').firstChild.textContent.trim()+' (type a number)');
  box.style.cssText='display:block;width:10em;margin-top:4px;padding:8px;font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:6px';
  r.after(box);r.step=1;
  // capture phase: runs before the calculator reads the slider
  document.addEventListener('input',e=>{
    if(e.target!==r||!e.isTrusted)return;
    if(money)r.value=Math.round(r.value/snap)*snap;
    box.value=r.value;
  },true);
  box.addEventListener('input',()=>{
    const v=Math.round(+box.value);
    if(box.value===''||v<+r.min||(!money&&v>top))return;
    if(money)r.max=Math.max(top,v);
    r.value=v;r.dispatchEvent(new Event('input'));
  });
  box.addEventListener('change',()=>{box.value=r.value;});
});
// one balance box per IRA when there are two or more
const FIELD='display:block;width:100%;max-width:12em;margin:6px 0;padding:8px;font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:6px';
function addIra(i,wrap){
  const row=document.createElement('div');
  row.style.cssText='display:grid;grid-template-columns:1.2fr 1.2fr .8fr;gap:10px;align-items:start';
  row.innerHTML=`<div><label style="font-weight:400"><input type="checkbox" class="want"> Do you want to name IRA ${i}?</label><input class="name-in" type="text" maxlength="40" placeholder="Name" aria-label="Name of IRA ${i}" style="${FIELD}" hidden></div><label>Balance of IRA ${i} on Dec 31 of the year before ($)<input class="amt-in" type="number" min="0" inputmode="decimal" style="${FIELD}"></label><div>RMD for IRA ${i}<br><b class="amt share" style="display:block;margin-top:12px"></b></div>`;
  $(wrap).append(row);
}
function syncIras(nId,wrapId,labId,balId){
  const n=Math.min(20,Math.max(1,Math.floor(+$(nId).value)||1)), wrap=$(wrapId), many=n>1, bal=$(balId);
  wrap.hidden=!many;$(labId).hidden=many;
  while(many&&wrap.children.length<n)addIra(wrap.children.length+1,wrapId);
  while(wrap.children.length>n)wrap.lastElementChild.remove();
  if(many){
    const total=[...wrap.querySelectorAll('.amt-in')].reduce((t,x)=>t+Math.max(0,+x.value||0),0);
    bal.max=Math.max(3000000,total);bal.value=total;
  }
  if(bal.nextElementSibling)bal.nextElementSibling.value=bal.value;
  bal.dispatchEvent(new Event('input'));
}
// each account's share: its balance times (total RMD / total balance)
function shares(wrapId,outId,ratio){
  const out=$(outId), wrap=$(wrapId);
  out.textContent='';
  [...wrap.children].forEach((row,i)=>{
    const amt=Math.max(0,+row.querySelector('.amt-in').value||0)*(ratio||0);
    row.querySelector('.share').textContent=usd(amt);
    if(wrap.hidden||ratio===undefined)return;
    const name=row.querySelector('.name-in'), line=document.createElement('p'), b=document.createElement('b');
    b.className='amt';b.textContent=usd(amt);
    line.append(((!name.hidden&&name.value.trim())||`IRA ${i+1}`)+': ',b);
    out.append(line);
  });
}
function split(){
  const d=+$('out').dataset.d;
  shares('iras','split',d?1/d:undefined);
}
// penalty if the full RMD shown above is missed: 25%, or 10% if corrected in time
function penalty(){
  const el=$('inh').hidden?$('out'):$('iout'), t=el.textContent, amt=+t.replace(/[^0-9]/g,'');
  $('pen').hidden=!/[0-9]/.test(t);
  $('pout').innerHTML=amt?`Amount missed (the full RMD): ${usd(amt)}\nPenalty at 25%: ${red(amt*.25)}\nPenalty at 10%, if corrected in time: ${red(amt*.1)}`:'No RMD is due, so there is no penalty.';
  $('pout').style.whiteSpace='pre-line';
}
document.addEventListener('input',penalty);
penalty();
[['nira','iras','ballab','bal'],['inira','iiras','iballab','ib']].forEach(ids=>{
  $(ids[0]).addEventListener('input',()=>syncIras(...ids));
  $(ids[1]).addEventListener('input',e=>{
    if(e.target.className==='want')e.target.closest('div').querySelector('.name-in').hidden=!e.target.checked;
    syncIras(...ids);
  });
});
