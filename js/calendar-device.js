(function(){
  // Detect iOS
  function isIOS(){
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function toICSDate(s){
    // s like "2026-05-06 08:00" (same format used in dist/guest.js)
    try{
      const d = new Date(s.replace(' ','T')+':00Z');
      return d.toISOString().replace(/-|:|\.\d{3}/g,'');
    }catch(e){
      return new Date().toISOString().replace(/-|:|\.\d{3}/g,'');
    }
  }

  function escapeICSText(t){
    return (t||'').replace(/\n/g,'\\n').replace(/,/g,'\\,');
  }

  function openGoogleCalendar({summary,dtstart,dtend,description,location}){
    // Convert dates from YYYYMMDDTHHMMSSZ to YYYYMMDDTHHMMSS format for Google Calendar
    const start = dtstart.replace('Z','');
    const end = dtend.replace('Z','');
    
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: summary,
      dates: `${start}/${end}`,
      details: description,
      location: location
    });

    const calendarUrl = `https://calendar.google.com/calendar/render?${params.toString()}`;
    window.location.href = calendarUrl;
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const btn = document.querySelector('#home button');
    if(!btn) return;

    // Capture phase so we can stop other handlers (the compiled guest.js opens Google Calendar)
    btn.addEventListener('click', function(ev){
      if(!isIOS()) return; // leave existing Google behavior for Android/others

      // Stop other click handlers (prevent opening Google Calendar)
      ev.preventDefault();
      ev.stopImmediatePropagation();

      // Use the exact same data used by `dist/guest.js` p() function
      const summary = 'The Wedding Reception of Sujoy and Lopa';
      const startRaw = '2026-05-06 08:00';
      const endRaw = '2026-05-06 12:00';
      const description = 'With due respect, we cordially invite you to attend our reception. Thank you for your attention and prayers, which are a great joy and honor for us.';
      const location = 'NOA Convention Center & Hotel, Noakhali, Bangladesh - 3800.';

      const dtstart = toICSDate(startRaw);
      const dtend = toICSDate(endRaw);

      openGoogleCalendar({summary,dtstart,dtend,description,location});
    }, true);
  });
})();
