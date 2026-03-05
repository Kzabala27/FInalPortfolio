//toggle style switcher
const styleSwitcherToggle = document.querySelector('.style-switcher-toggler');
styleSwitcherToggle.addEventListener('click',()=> {
    document.querySelector('.style-switcher').classList.toggle('open');
    // Close cursor switcher if open
    document.querySelector('.cursor-switcher').classList.remove('open');
})

//toggle cursor switcher
const cursorSwitcherToggle = document.querySelector('.cursor-switcher-toggler');
cursorSwitcherToggle.addEventListener('click',()=> {
    document.querySelector('.cursor-switcher').classList.toggle('open');
    // Close style switcher if open
    document.querySelector('.style-switcher').classList.remove('open');
})

//scroll - close both drawers
window.addEventListener('scroll',()=>{
    if(document.querySelector('.style-switcher').classList.contains('open'))
    {
        document.querySelector('.style-switcher').classList.remove('open');
    }
    if(document.querySelector('.cursor-switcher').classList.contains('open'))
    {
        document.querySelector('.cursor-switcher').classList.remove('open');
    }
})

// theme color
const alternateStyles = document.querySelectorAll('.alternate-style');
function setActiveStyle(color)
{
    alternateStyles.forEach((style) => {
        if(color === style.getAttribute('title'))
        {
            style.removeAttribute('disabled');
        }
        else
        {
            style.setAttribute('disabled','true');
        }
    })
    
    // Auto-close the style switcher drawer after selecting a color
    document.querySelector('.style-switcher').classList.remove('open');
}

//dark mode
const dayNight = document.querySelector ('.day-night');
dayNight.addEventListener('click',() =>{
    dayNight.querySelector('i').classList.toggle('fa-sun');
    dayNight.querySelector('i').classList.toggle('fa-moon');
    document.body.classList.toggle('dark');
})

window.addEventListener('load', () => {
    if(document.body.classList.contains('dark'))
    {
        dayNight.querySelector('i').classList.add('fa-sun');
    }
    else
    {
        dayNight.querySelector('i').classList.add('fa-moon');
    }
})


// Cursor Switcher
const cursorTypes = ['cursor-normal', 'cursor-fire', 'cursor-freeze', 'cursor-ghost'];

function setActiveCursor(cursorType) {
    // Remove all cursor classes
    document.body.classList.remove(...cursorTypes);
    
    // Add selected cursor class
    document.body.classList.add(cursorType);
    
    // Update active state on cursor options
    const cursorOptions = document.querySelectorAll('.cursors span');
    cursorOptions.forEach(option => {
        option.classList.remove('active');
    });
    document.querySelector('.cursors .' + cursorType).classList.add('active');
    
    // Update the cursor switcher toggler icon
    const togglerIcon = document.querySelector('.cursor-switcher-toggler i');
    if(togglerIcon) {
        togglerIcon.className = ''; // Clear all classes
        
        switch(cursorType) {
            case 'cursor-normal':
                togglerIcon.className = 'fas fa-mouse-pointer';
                break;
            case 'cursor-fire':
                togglerIcon.className = 'fas fa-fire';
                break;
            case 'cursor-freeze':
                togglerIcon.className = 'fas fa-snowflake';
                break;
            case 'cursor-ghost':
                togglerIcon.className = 'fas fa-ghost';
                break;
        }
    }
    
    // Auto-close the cursor switcher drawer after selecting a cursor
    document.querySelector('.cursor-switcher').classList.remove('open');
}

// Initialize with normal cursor
window.addEventListener('load', () => {
    setActiveCursor('cursor-normal');
});
