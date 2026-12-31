import { pdfCardSize } from './dashboard-detail';
/** Capture only marked summaries, never controls, filters or the register. */
export async function downloadDashboardCards(root:HTMLElement,title:string,organization:string){
 const cards=Array.from(root.querySelectorAll<HTMLElement>('[data-pdf-card]')).filter(card=>!card.parentElement?.closest('[data-pdf-card]'));
 if(!cards.length)throw new Error('No dashboard cards to export');
 const [{default:capture},{jsPDF}]=await Promise.all([import('html2canvas-pro'),import('jspdf')]);
 await document.fonts.ready;
 const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
 for(const [index,card] of cards.entries()){
  const canvas=await capture(card,{scale:2,backgroundColor:'#F4F7FF',logging:false,onclone:(cloned)=>{cloned.querySelectorAll('[data-pdf-exclude]').forEach(el=>el.remove());}});
  if(!canvas.width||!canvas.height)throw new Error('A dashboard card could not be rendered');
  if(index)doc.addPage();
  doc.setTextColor(37,99,235);doc.setFontSize(16);doc.text(title,14,13);
  doc.setFontSize(9);doc.setTextColor(70,70,90);doc.text(`${organization} | ${new Date().toLocaleString('en-IN')}`,14,20);
  const size=pdfCardSize(canvas.width,canvas.height);doc.addImage(canvas.toDataURL('image/jpeg',0.92),'JPEG',14,29,size.width,size.height);
  doc.setFontSize(8);doc.text(`Page ${index+1} of ${cards.length}`,283,203,{align:'right'});
 }
 doc.save(`${title.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}.pdf`);
}
