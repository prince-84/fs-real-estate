// mobile menu
var menuBtn=document.getElementById('menuBtn');
var navLinks=document.getElementById('navLinks');
if(menuBtn){
  menuBtn.addEventListener('click',function(){
    navLinks.classList.toggle('open');
  });
}

// Enquire modal — shared across all pages
var modalOverlay=document.getElementById('modalOverlay');
function selectOption(sel,name){
  for(var i=0;i<sel.options.length;i++){
    if(sel.options[i].text.replace('&amp;','&')===name){sel.selectedIndex=i;break}
  }
}
window.openModal = function(serviceName){
  var sel=document.getElementById('modalServiceSelect');
  if(serviceName && sel)selectOption(sel,serviceName);
  modalOverlay.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(function(){var n=document.querySelector('#modalLeadForm input[name=name]');if(n)n.focus()},150);
}
window.enquireService = function(name){ window.openModal(name); }
window.closeModal = function(){
  modalOverlay.classList.remove('open');
  document.body.style.overflow='';
}
document.addEventListener('DOMContentLoaded',function(){
  var modalClose=document.getElementById('modalClose');
  if(modalClose)modalClose.addEventListener('click',window.closeModal);
  if(modalOverlay)modalOverlay.addEventListener('click',function(e){if(e.target===this)window.closeModal();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')window.closeModal();});
});

// ============================================================================
// !! LAUNCH BLOCKER !! Every form on this site (hero, contact page, and the
// popup modal) calls handleLeadSubmit() below. It currently only validates
// the fields and shows a "Thank you" message — it does NOT send the lead
// anywhere. Until the fetch() call is uncommented and pointed at a real
// endpoint (CRM webhook, GoHighLevel, Zapier, email API, etc.), every
// enquiry a visitor submits is silently thrown away and the business never
// receives it. This must be wired up before going live.
// ============================================================================
function handleLeadSubmit(f){
  var ok=true;
  f.querySelectorAll('[required]').forEach(function(el){
    if(!el.value){ok=false;el.style.outline='2px solid #d66'}
    else{el.style.outline=''}
  });
  if(!ok)return false;
  var data=Object.fromEntries(new FormData(f).entries());
  // TODO (required before launch): send `data` to your real endpoint, e.g.:
  // fetch('https://your-webhook-url', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
  // Once the fetch above is wired up, only redirect inside its .then() so a failed
  // submission doesn't send the visitor to a false "thank you" confirmation.
  window.location.href='thank-you.html';
  return true;
}
document.addEventListener('DOMContentLoaded',function(){
  var modalForm=document.getElementById('modalLeadForm');
  if(modalForm){
    modalForm.addEventListener('submit',function(e){
      e.preventDefault();
      handleLeadSubmit(this);
    });
  }
  var pageForm=document.getElementById('pageLeadForm');
  if(pageForm){
    pageForm.addEventListener('submit',function(e){
      e.preventDefault();
      handleLeadSubmit(this);
    });
  }
  var heroForm=document.getElementById('heroLeadForm');
  if(heroForm){
    heroForm.addEventListener('submit',function(e){
      e.preventDefault();
      handleLeadSubmit(this);
    });
  }
});

// Initialize intl-tel-input on all tel inputs
document.addEventListener('DOMContentLoaded', function() {
  var phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(function(input) {
    if (window.intlTelInput) {
      window.intlTelInput(input, {
        utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.4/build/js/utils.js",
        initialCountry: "auto",
        geoIpLookup: function(callback) {
          fetch("https://ipapi.co/json")
            .then(function(res) { return res.json(); })
            .then(function(data) { callback(data.country_code); })
            .catch(function() { callback("ae"); }); // Default to UAE
        },
        separateDialCode: true,
      });
    }
  });
});
