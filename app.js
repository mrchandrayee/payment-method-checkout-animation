(() => {
  const form=document.querySelector("#paymentForm");
  const checkout=document.querySelector("#checkout");
  const card=document.querySelector("#bankCard");
  const processing=document.querySelector("#processing");
  const processTitle=document.querySelector("#processTitle");
  const processSub=document.querySelector("#processSub");
  const payButton=document.querySelector("#payButton");
  const payText=document.querySelector("#payText");
  let timer;
  const digits=value=>value.replace(/\D/g,"");

  document.querySelector("#name").addEventListener("input",e=>{
    document.querySelector("#previewName").textContent=(e.target.value.trim()||"YOUR NAME").toUpperCase().slice(0,22);
  });
  document.querySelector("#number").addEventListener("input",e=>{
    const raw=digits(e.target.value).slice(0,16);
    e.target.value=raw.replace(/(\d{4})(?=\d)/g,"$1 ").trim();
    const visible=raw.length>4?"••••  ••••  ••••  "+raw.slice(-4):raw.padEnd(16,"•").replace(/(.{4})/g,"$1 ").trim();
    document.querySelector("#previewNumber").textContent=visible;
    document.querySelector("#brandMark").textContent=raw.startsWith("4")?"VISA":raw.startsWith("5")?"MC":"CARD";
  });
  document.querySelector("#expiry").addEventListener("input",e=>{
    let v=digits(e.target.value).slice(0,4);
    if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);
    e.target.value=v;
    document.querySelector("#previewExpiry").textContent=v||"••/••";
  });
  document.querySelector("#cvc").addEventListener("focus",()=>card.classList.add("flipped"));
  document.querySelector("#cvc").addEventListener("blur",()=>card.classList.remove("flipped"));
  document.querySelector("#cvc").addEventListener("input",e=>{
    e.target.value=digits(e.target.value).slice(0,4);
    document.querySelector("#previewCvc").textContent=e.target.value||"•••";
  });

  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    clearTimeout(timer);
    checkout.classList.add("processing-mode");
    processing.classList.remove("success");
    payButton.disabled=true;
    payText.textContent="Processing…";
    processTitle.textContent="Authorising with your bank";
    processSub.textContent="Card ending "+digits(document.querySelector("#number").value).slice(-4)+" · $1,248.00";
    timer=setTimeout(()=>{
      processing.classList.add("success");
      processTitle.textContent="Paid $1,248.00";
      processSub.textContent="Demo payment approved · no money was charged";
      payButton.disabled=false;
      payText.textContent="Pay $1,248.00";
    },1900);
  });
  document.querySelector("#again").addEventListener("click",()=>{
    clearTimeout(timer);
    checkout.classList.remove("processing-mode");
    processing.classList.remove("success");
    form.reset();
    document.querySelector("#previewName").textContent="A. HASIB";
    document.querySelector("#previewNumber").textContent="••••  ••••  ••••  4242";
    document.querySelector("#previewExpiry").textContent="••/••";
    document.querySelector("#previewCvc").textContent="•••";
    document.querySelector("#brandMark").textContent="VISA";
    card.classList.remove("flipped");
    payButton.disabled=false;
    payText.textContent="Pay $1,248.00";
  });
})();