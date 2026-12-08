const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());const iso=today.toISOString().slice(0,10);
$("#checkin").min=iso;$("#checkout").min=iso;
$("#checkin").addEventListener("change",()=>{const d=new Date($("#checkin").value+"T00:00:00");d.setDate(d.getDate()+1);$("#checkout").min=d.toISOString().slice(0,10);if($("#checkout").value && $("#checkout").value<=$("#checkin").value)$("#checkout").value="";});
document.querySelectorAll(".choose-room").forEach(b=>b.addEventListener("click",()=>{$("#room").value=b.dataset.room;$("#booking").scrollIntoView({behavior:"smooth"});}));
document.querySelectorAll(".gallery-item").forEach(b=>b.addEventListener("click",()=>{$("#lightboxImg").src=b.dataset.src;$("#lightbox").classList.add("open");$("#lightbox").setAttribute("aria-hidden","false");}));
function closeBox(){$("#lightbox").classList.remove("open");$("#lightbox").setAttribute("aria-hidden","true");}
$("#lightboxClose").addEventListener("click",closeBox);$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeBox();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox();});
$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const ci=$("#checkin").value,co=$("#checkout").value;if(!ci||!co||co<=ci){$("#formStatus").textContent="Please choose a valid check-in and check-out date.";return;}
const payload={name:$("#guestName").value,phone:$("#guestPhone").value,email:$("#guestEmail").value,checkin:ci,checkout:co,adults:$("#adults").value,children:$("#children").value,room:$("#room").value,message:$("#guestMessage").value,createdAt:new Date().toISOString(),status:"Enquiry — awaiting property confirmation"};
const existing=JSON.parse(localStorage.getItem("pineViewEnquiries")||"[]");existing.push(payload);localStorage.setItem("pineViewEnquiries",JSON.stringify(existing));
const msg=`Hello, I would like to enquire about a stay at Tirthan Valley Pine View Home Stay.%0AName: ${encodeURIComponent(payload.name)}%0ACheck-in: ${ci}%0ACheck-out: ${co}%0AGuests: ${payload.adults} adults, ${payload.children} children%0ARoom: ${encodeURIComponent(payload.room)}%0APhone: ${encodeURIComponent(payload.phone)}%0AMessage: ${encodeURIComponent(payload.message)}`;
const wa=localStorage.getItem("pineViewWhatsApp")||"";$("#formStatus").textContent="Your enquiry has been saved in this browser. Add the property's WhatsApp number in Admin settings to send it directly. This is not a confirmed booking.";
if(wa){window.open(`https://wa.me/${wa.replace(/\D/g,"")}?text=${msg}`,"_blank","noopener");}
e.target.reset();});
