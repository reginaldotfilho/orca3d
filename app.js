
const ids=['pieceName','material','color','height','width','length','qty','grams','failedGrams','hours','minutes','laborMinutes','spool','hourRate','finish','pack','otherUnit','watts','kwh','wear','printerPrice','printerLife','fixedPerUnit','paymentFee','fixedFee','taxProvision','targetMargin'];
const defaults={pieceName:'',material:'PLA',color:'',height:'',width:'',length:'',qty:1,grams:50,failedGrams:0,hours:3,minutes:0,laborMinutes:30,spool:100,hourRate:10,finish:0,pack:0,otherUnit:0,watts:120,kwh:0.84,wear:1,printerPrice:0,printerLife:5000,fixedPerUnit:0,paymentFee:0,fixedFee:0,taxProvision:0,targetMargin:30};
const $=id=>document.getElementById(id);
const val=id=>Math.max(0,Number($(id).value)||0);
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const pct=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
function setText(id,value){$(id).textContent=value;}
let piecePhotoData='';
let suggestedUnitPrice=0;
const osFieldIds=['osNumber','osDate','customerName','customerPhone','deliveryDate','osDescription','osNotes'];
function localDateValue(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function makeOSNumber(){const d=new Date();return 'OS-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0');}
function formatDate(value){if(!value)return 'A combinar';const p=value.split('-');return p.length===3?`${p[2]}/${p[1]}/${p[0]}`:value;}
const osFieldLimits={osNumber:40,osDate:10,customerName:120,customerPhone:32,deliveryDate:10,osDescription:250,osNotes:500};
function saveOSFields(){
 if($('persistOsData').checked){
  const data={};osFieldIds.forEach(id=>data[id]=String($(id).value).slice(0,osFieldLimits[id]||120));
  try{localStorage.setItem('rtech3d-os-v1',JSON.stringify(data));}catch(e){alert('Não foi possível salvar os dados da ordem de serviço neste navegador.');}
 }
 updateServiceOrderPreview();
}
function readStoredObject(key,maxChars){
 try{const raw=localStorage.getItem(key);if(!raw)return null;if(raw.length>maxChars){localStorage.removeItem(key);return null;}const value=JSON.parse(raw);return value&&typeof value==='object'&&!Array.isArray(value)?value:null;}catch(e){return null;}
}
function restoreFields(fieldIds,data,limits={}){
 if(!data)return;
 fieldIds.forEach(id=>{
  const el=$(id),v=data[id];if(typeof v!=='string'&&!(typeof v==='number'&&Number.isFinite(v)))return;
  const s=String(v),limit=limits[id]||((el.maxLength>0)?el.maxLength:64);if(s.length>limit)return;
  if(el.tagName==='SELECT'&&!Array.from(el.options).some(option=>option.value===s))return;
  if(el.type==='number'&&s!==''){
   const n=Number(s),min=el.min===''?-Infinity:Number(el.min),max=el.max===''?Infinity:Number(el.max);
   if(!Number.isFinite(n)||n<min||n>max)return;
  }
  el.value=s;
 });
}
function updateServiceOrderPreview(){
 if(!$('osDocNumber'))return;
 const name=$('pieceName').value.trim()||'Peça personalizada';
 const dims=[$('height').value,$('width').value,$('length').value];
 const dimensions=dims.some(v=>String(v).trim())?dims.map(v=>String(v).trim()?v+' mm':'—').join(' × '):'Não informadas';
 const qty=Math.max(1,Math.floor(val('qty')));
 const total=suggestedUnitPrice*qty;
 $('osDocNumber').textContent=$('osNumber').value.trim()||'OS não numerada';
 $('osDocDate').textContent=formatDate($('osDate').value);
 $('osDocDelivery').textContent=formatDate($('deliveryDate').value);
 $('osDocCustomer').textContent=$('customerName').value.trim()||'Não informado';
 $('osDocPhone').textContent=$('customerPhone').value.trim()||'Não informado';
 $('osDocProduct').textContent=name;
 $('osDocDescription').textContent=$('osDescription').value.trim()||'Fabricação de peça por impressão 3D.';
 $('osDocMaterial').textContent=$('material').value||'Não informado';
 $('osDocColor').textContent=$('color').value.trim()||'Não informada';
 $('osDocDimensions').textContent=dimensions;
 $('osDocQty').textContent=qty+' '+(qty===1?'unidade':'unidades');
 $('osDocTotal').textContent=brl(total);
 const notes=$('osNotes').value.trim();$('osDocNotes').textContent=notes||'Nenhuma observação adicional.';
 $('osDocNotesWrap').hidden=!notes;
 if(piecePhotoData){$('osDocPhoto').src=piecePhotoData;$('osDocPhotoWrap').classList.add('visible');}else{$('osDocPhoto').removeAttribute('src');$('osDocPhotoWrap').classList.remove('visible');}
}
function printCalculator(){
 calculate();
 document.body.classList.remove('print-os');
 document.body.classList.add('print-calculator');
 window.print();
}
async function printServiceOrder(){document.body.classList.remove('print-calculator');calculate();if(!$('customerName').value.trim()){alert('Informe o nome do cliente antes de gerar a ordem de serviço.');$('customerName').focus();return;}if(!Number(($('rSuggested').textContent||'').replace(/[^0-9,.]/g,'').replace(/\./g,'').replace(',','.'))){alert('Confira os dados e as porcentagens na aba Venda e preço antes de gerar a ordem de serviço.');return;}updateServiceOrderPreview();if(piecePhotoData){try{await $('osDocPhoto').decode();}catch(e){}}document.body.classList.add('print-os');window.print();}
window.addEventListener('afterprint',()=>document.body.classList.remove('print-os','print-calculator'));
osFieldIds.forEach(id=>$(id).addEventListener('input',saveOSFields));
function renderPhoto(){
 const preview=$('photoPreview'),quote=$('quotePhoto'),quoteImg=$('quotePhotoImg');
 if(piecePhotoData){preview.src=piecePhotoData;preview.classList.add('visible');quoteImg.src=piecePhotoData;quote.classList.add('visible');}
 else{preview.removeAttribute('src');preview.classList.remove('visible');quoteImg.removeAttribute('src');quote.classList.remove('visible');}
 updateServiceOrderPreview();
}
function storePhoto(){
 try{
  if(piecePhotoData){
   if(piecePhotoData.length>MAX_PHOTO_DATA_CHARS||!PHOTO_DATA_RE.test(piecePhotoData))throw new Error('Foto inválida ou maior que o limite seguro.');
   localStorage.setItem('rtech3d-photo-v1',piecePhotoData);
  }else localStorage.removeItem('rtech3d-photo-v1');
 }catch(e){alert('Não foi possível salvar a foto neste navegador. Tente uma imagem menor ou apague dados antigos.');}
 renderPhoto();
}
const MAX_UPLOAD_BYTES=8*1024*1024;
const MAX_IMAGE_PIXELS=16_000_000;
const MAX_IMAGE_EDGE=8_000;
const MAX_PHOTO_DATA_CHARS=1_500_000;
const PHOTO_DATA_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;
function readImageDimensions(file){
 return file.slice(0,Math.min(file.size,1024*1024)).arrayBuffer().then(buffer=>{
  const b=new Uint8Array(buffer);
  if(b.length>=24&&b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10){
   const v=new DataView(buffer);return {format:'image/png',width:v.getUint32(16,false),height:v.getUint32(20,false)};
  }
  if(b.length>=4&&b[0]===255&&b[1]===216){
   let p=2;const sof=new Set([192,193,194,195,197,198,199,201,202,203,205,206,207]);
   while(p+4<=b.length){
    while(p<b.length&&b[p]!==255)p++;
    while(p<b.length&&b[p]===255)p++;
    if(p>=b.length)break;
    const marker=b[p++];
    if(marker===217||marker===218)break;
    if(marker===0||marker===1||(marker>=208&&marker<=215))continue;
    if(p+2>b.length)break;
    const length=(b[p]<<8)|b[p+1];
    if(length<2||p+length>b.length)break;
    if(sof.has(marker)&&length>=7){
     return {format:'image/jpeg',height:(b[p+3]<<8)|b[p+4],width:(b[p+5]<<8)|b[p+6]};
    }
    p+=length;
   }
  }
  throw new Error('Formato inválido ou imagem sem dimensões reconhecidas.');
 });
}
function savePhotoDataUrl(dataUrl){
 if(typeof dataUrl!=='string'||dataUrl.length>MAX_PHOTO_DATA_CHARS||!PHOTO_DATA_RE.test(dataUrl)){
  piecePhotoData='';
  try{localStorage.removeItem('rtech3d-photo-v1');}catch(e){}
  alert('A imagem ficou grande demais após a redução. Escolha uma foto menor.');
  renderPhoto();return;
 }
 piecePhotoData=dataUrl;storePhoto();
}
async function processPhotoFile(file){
 if(!file)return;
 if(file.size>MAX_UPLOAD_BYTES){alert('A foto deve ter até 8 MB.');return;}
 const dimensions=await readImageDimensions(file);
 if(!['image/jpeg','image/png'].includes(dimensions.format))throw new Error('Use uma imagem JPEG ou PNG.');
 if(!Number.isInteger(dimensions.width)||!Number.isInteger(dimensions.height)||dimensions.width<1||dimensions.height<1||dimensions.width>MAX_IMAGE_EDGE||dimensions.height>MAX_IMAGE_EDGE||dimensions.width*dimensions.height>MAX_IMAGE_PIXELS){
  throw new Error('A imagem deve ter no máximo 8.000 px por lado e 16 megapixels.');
 }
 let source=null,bitmap=null,objectUrl='';
 try{
  if(typeof createImageBitmap==='function'){
   bitmap=await createImageBitmap(file);source=bitmap;
  }else{
   objectUrl=URL.createObjectURL(file);
   source=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Não foi possível decodificar a imagem.'));img.src=objectUrl;});
  }
  const scale=Math.min(1,1400/Math.max(source.width,source.height));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('O navegador não conseguiu preparar a imagem.');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
  if(!blob||blob.size>1_100_000)throw new Error('A foto continuou grande após a redução. Escolha outra imagem.');
  const reader=new FileReader();
  reader.onload=()=>savePhotoDataUrl(reader.result);
  reader.onerror=()=>alert('Não foi possível preparar a foto reduzida.');
  reader.readAsDataURL(blob);
 }finally{
  if(bitmap)bitmap.close();
  if(objectUrl)URL.revokeObjectURL(objectUrl);
 }
}
$('piecePhoto').addEventListener('change',async event=>{
 const file=event.target.files&&event.target.files[0];if(!file)return;
 try{await processPhotoFile(file);}catch(e){alert(e.message||'Não foi possível abrir essa imagem.');event.target.value='';}
});
$('removePhoto').addEventListener('click',()=>{$('piecePhoto').value='';piecePhotoData='';storePhoto();});
function calculate(){
 const qty=Math.max(1,Math.floor(val('qty')));
 const printHours=val('hours')+Math.min(59,val('minutes'))/60;
 const totalGrams=val('grams')+val('failedGrams');
 const filament=totalGrams/1000*val('spool');
 const energyCostPerHour=val('watts')/1000*val('kwh');
 $('energyCostHour').value=brl(energyCostPerHour)+' / hora';
 const energy=printHours*energyCostPerHour;
 const maintenance=printHours*val('wear');
 const depreciation=(val('printerPrice')>0 && val('printerLife')>0)?printHours*val('printerPrice')/val('printerLife'):0;
 const labor=val('laborMinutes')/60*val('hourRate');
 const variable=(val('finish')+val('pack')+val('otherUnit'))*qty;
 const fixed=val('fixedPerUnit')*qty;
 const productionBatchCost=filament+energy+maintenance+depreciation+labor+variable+fixed;
 const unitCost=productionBatchCost/qty;

 // Pricing is calculated from the target net margin after payment fees and the entered tax provision.
 const paymentRate=val('paymentFee')/100;
 const taxRate=val('taxProvision')/100;
 const targetMargin=val('targetMargin')/100;
 const feeFixedPerUnit=val('fixedFee')/qty;
 const denominator=1-paymentRate-taxRate-targetMargin;
 const rawSuggested=denominator>0?(unitCost+feeFixedPerUnit)/denominator:0;
 const suggested=Math.round((rawSuggested+Number.EPSILON)*100)/100;
 suggestedUnitPrice=suggested;
 const paymentPerUnit=suggested*paymentRate;
 const taxPerUnit=suggested*taxRate;
 const saleExpensesPerUnit=paymentPerUnit+taxPerUnit+feeFixedPerUnit;
 const allCostPerUnit=unitCost+saleExpensesPerUnit;
 const netProfitPerUnit=suggested-allCostPerUnit;
 const revenue=suggested*qty;
 const saleExpenses=saleExpensesPerUnit*qty;
 const allCosts=productionBatchCost+saleExpenses;
 const netProfit=revenue-allCosts;
 const netMargin=revenue>0?netProfit/revenue*100:0;

 setText('rName',$('pieceName').value.trim()||'Não informado');
 setText('rMaterial',$('material').value+' / '+($('color').value.trim()||'Cor não informada'));
 const dims=[$('height').value,$('width').value,$('length').value];
 setText('rDimensions',dims.some(v=>v.trim())?dims.map(v=>v.trim()?v+' mm':'—').join(' × '):'Não informadas');
 setText('rQty',qty+' '+(qty===1?'unidade':'unidades'));

 setText('rRevenue',brl(revenue));setText('rRevenueUnit','Por unidade: '+brl(suggested));
 setText('rBatchCost',brl(allCosts));setText('rCostUnit','Por unidade: '+brl(allCostPerUnit));
 setText('rNetProfit',brl(netProfit));setText('rProfitUnit','Por unidade: '+brl(netProfitPerUnit));
 setText('rSuggested',suggested>0?brl(suggested):'Revise as porcentagens');
 setText('rSuggestedMargin',pct(netMargin));
 setText('livePrice',suggested>0?brl(suggested):'—');
 setText('liveTeaserPrice',suggested>0?brl(suggested):'—');
 setText('liveRevenue',brl(revenue));setText('liveMargin',pct(netMargin));
 setText('liveQty',qty+' '+(qty===1?'unidade':'unidades'));

 setText('rFilament',brl(filament));setText('rEnergy',brl(energy));setText('rWear',brl(maintenance));
 setText('rDepreciation',brl(depreciation));setText('rLabor',brl(labor));setText('rVariable',brl(variable));
 setText('rFixed',brl(fixed));setText('rSaleExpenses',brl(saleExpenses));setText('rAllCosts',brl(allCosts));

 setText('rUnitCost',brl(unitCost));setText('rUnitSaleExpenses',brl(saleExpensesPerUnit));
 setText('rUnitRevenue',brl(suggested));setText('rUnitNetProfit',brl(netProfitPerUnit));
 setText('rUnitMargin',pct(suggested>0?netProfitPerUnit/suggested*100:0));
 setText('rRevenueDetail',brl(revenue));setText('rAllCostsDetail',brl(allCosts));
 setText('rNetProfitDetail',brl(netProfit));setText('rMarginDetail',pct(netMargin));

 const profitNodes=['rNetProfit','rProfitUnit','rNetProfitDetail','rUnitNetProfit'];
 profitNodes.forEach(id=>$(id).className=netProfit>=0?'positive':'loss');
 updateServiceOrderPreview();
}
function save(){
 const data={};ids.forEach(id=>data[id]=$(id).value);
 try{localStorage.setItem('rtech3d-costs-v2',JSON.stringify(data));}catch(e){}
 calculate();
}
ids.forEach(id=>$(id).addEventListener('input',save));
const saved=readStoredObject('rtech3d-costs-v2',20_000);
if(saved){restoreFields(ids,saved,{pieceName:120,color:60});if(Number(saved.watts)===80)$('watts').value=defaults.watts;}
try{
 const savedPhoto=localStorage.getItem('rtech3d-photo-v1')||'';
 if(savedPhoto.length<=MAX_PHOTO_DATA_CHARS&&PHOTO_DATA_RE.test(savedPhoto))piecePhotoData=savedPhoto;
 else if(savedPhoto)localStorage.removeItem('rtech3d-photo-v1');
	}catch(e){piecePhotoData='';}
renderPhoto();
try{$('legacyOSNotice').hidden=!localStorage.getItem('rtech3d-os-v1');}catch(e){$('legacyOSNotice').hidden=true;}
if(!$('osNumber').value)$('osNumber').value=makeOSNumber();
if(!$('osDate').value)$('osDate').value=localDateValue();
updateServiceOrderPreview();
function resetDefaults(){ids.forEach(id=>$(id).value=defaults[id]);save();}
function handleOsStorageConsent(){
 if($('persistOsData').checked){
  const stored=readStoredObject('rtech3d-os-v1',10_000);
  if(stored)restoreFields(osFieldIds,stored,osFieldLimits);
  $('legacyOSNotice').hidden=true;saveOSFields();
 }else{
  try{localStorage.removeItem('rtech3d-os-v1');}catch(e){}
  $('legacyOSNotice').hidden=true;updateServiceOrderPreview();
 }
}
function clearLocalData(){
 if(!window.confirm('Apagar os custos, a foto e os dados da ordem de serviço salvos por esta calculadora neste navegador?'))return;
 ['rtech3d-costs-v2','rtech3d-photo-v1','rtech3d-os-v1'].forEach(key=>{try{localStorage.removeItem(key);}catch(e){}});
 ids.forEach(id=>$(id).value=defaults[id]);osFieldIds.forEach(id=>$(id).value='');
 $('osNumber').value=makeOSNumber();$('osDate').value=localDateValue();$('persistOsData').checked=false;
 $('legacyOSNotice').hidden=true;piecePhotoData='';$('piecePhoto').value='';renderPhoto();calculate();
 alert('Os dados salvos por esta calculadora foram apagados deste navegador.');
}
$('printCalculatorButton').addEventListener('click',printCalculator);
$('resetDefaultsButton').addEventListener('click',resetDefaults);
$('printServiceOrderButton').addEventListener('click',printServiceOrder);
$('persistOsData').addEventListener('change',handleOsStorageConsent);
$('clearLocalDataButton').addEventListener('click',clearLocalData);
const flowSteps=[
 {id:'product',name:'Identificação do produto'},
 {id:'production',name:'Dados da impressão e produção'},
 {id:'costs',name:'Custos e despesas'},
 {id:'sale',name:'Venda e formação do preço'},
 {id:'result',name:'Resultado financeiro'},
 {id:'serviceOrder',name:'Ordem de serviço'}
];
let currentStep=0;
function goToStep(index){
 currentStep=Math.max(0,Math.min(flowSteps.length-1,index));
 const activeId=flowSteps[currentStep].id;
 $('liveSummary').hidden=activeId==='result'||activeId==='serviceOrder';
 document.querySelector('main').classList.toggle('wide-step',activeId==='result'||activeId==='serviceOrder');
 document.querySelector('main').classList.toggle('product-step',activeId==='product');
 document.querySelectorAll('.tab').forEach(btn=>{
  const btnIndex=flowSteps.findIndex(step=>step.id===btn.dataset.tab);
  btn.classList.toggle('active',btnIndex===currentStep);
  btn.classList.toggle('completed',btnIndex<currentStep);
  btn.setAttribute('aria-current',btnIndex===currentStep?'step':'false');
 });
 document.querySelectorAll('.tabpage').forEach(page=>page.classList.toggle('active',page.id===activeId));
 $('stepCounter').textContent=`Etapa ${currentStep+1} de ${flowSteps.length}`;
 $('stepName').textContent=flowSteps[currentStep].name;
 $('stepProgressBar').parentElement.dataset.step=String(currentStep+1);
 if(activeId==='result'||activeId==='serviceOrder')calculate();
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
 goToStep(flowSteps.findIndex(step=>step.id===btn.dataset.tab));
}));
document.querySelectorAll('.tabpage').forEach((page,index)=>{
 const controls=document.createElement('div');
 controls.className='flow-controls';
 const back=document.createElement('button');
 back.type='button';back.className='flow-back';back.textContent='← Voltar';
 back.disabled=index===0;back.addEventListener('click',()=>goToStep(index-1));
 const next=document.createElement('button');
 next.type='button';next.className='flow-next';
 next.textContent=index===flowSteps.length-1?'Voltar ao início':'Continuar →';
 next.addEventListener('click',()=>goToStep(index===flowSteps.length-1?0:index+1));
 controls.append(back,next);
 page.appendChild(controls);
});
const summaryViewport=window.matchMedia('(max-width:980px)');
function syncSummaryDisclosure(){ $('liveSummary').open=!summaryViewport.matches; }
syncSummaryDisclosure();
if(summaryViewport.addEventListener)summaryViewport.addEventListener('change',syncSummaryDisclosure);
else if(summaryViewport.addListener)summaryViewport.addListener(syncSummaryDisclosure);
goToStep(0);
calculate();
