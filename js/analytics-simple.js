// CountAPI Analytics - Synced Across All Devices
(function() {
    const NAMESPACE = 'portfolio-kenneth-2025';
    const STORAGE_PREFIX = 'analytics_';
    
    console.log('📊 Analytics initialized');
    
    // Try CountAPI first, fallback to localStorage
    async function getCount(key) {
        try {
            const response = await fetch(`https://api.countapi.xyz/get/${NAMESPACE}/${key}`);
            const data = await response.json();
            const count = data.value || 0;
            // Cache in localStorage
            localStorage.setItem(STORAGE_PREFIX + key, count.toString());
            console.log(`✅ Got ${key} from CountAPI: ${count}`);
            return count;
        } catch (error) {
            // Fallback to localStorage
            const cached = parseInt(localStorage.getItem(STORAGE_PREFIX + key)) || 0;
            console.log(`⚠️ CountAPI failed, using cached ${key}: ${cached}`);
            return cached;
        }
    }
    
    async function incrementCount(key) {
        try {
            const response = await fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${key}`);
            const data = await response.json();
            const count = data.value || 0;
            // Cache in localStorage
            localStorage.setItem(STORAGE_PREFIX + key, count.toString());
            console.log(`✅ Incremented ${key} on CountAPI: ${count}`);
            return count;
        } catch (error) {
            // Fallback to localStorage
            const current = parseInt(localStorage.getItem(STORAGE_PREFIX + key)) || 0;
            const newCount = current + 1;
            localStorage.setItem(STORAGE_PREFIX + key, newCount.toString());
            console.log(`⚠️ CountAPI failed, incremented locally ${key}: ${newCount}`);
            return newCount;
        }
    }
    
    // Track unique visitors (once per user)
    async function trackUniqueVisitor() {
        const hasVisited = localStorage.getItem('portfolio_has_visited');
        console.log('Has visited before:', hasVisited);
        
        if (!hasVisited) {
            console.log('New visitor - incrementing');
            localStorage.setItem('portfolio_has_visited', 'true');
            return await incrementCount('unique-visitors');
        }
        
        console.log('Returning visitor - getting count');
        return await getCount('unique-visitors');
    }
    
    // Track total visits (once per session)
    async function trackTotalVisits() {
        const countedThisSession = sessionStorage.getItem('visit_counted');
        console.log('Visit counted this session:', countedThisSession);
        
        if (!countedThisSession) {
            console.log('New session - incrementing visits');
            sessionStorage.setItem('visit_counted', 'true');
            return await incrementCount('total-visits');
        }
        
        console.log('Same session - getting count');
        return await getCount('total-visits');
    }
    
    // Get message count
    async function getMessageCount() {
        return await getCount('messages');
    }
    
    // Increment message count (called when form is submitted)
    window.incrementPortfolioMessageCount = async function() {
        console.log('📧 Incrementing message count');
        const count = await incrementCount('messages');
        await updateDisplay();
        return count;
    };
    
    // Update display
    async function updateDisplay() {
        console.log('🔄 Updating display...');
        
        const visitorEl = document.getElementById('visitor-count');
        const percentEl = document.getElementById('visitor-percent');
        const messageEl = document.getElementById('message-count');
        const visitEl = document.getElementById('visit-count');
        
        // Wait for DOM if elements not ready
        if (!visitorEl || !messageEl || !visitEl) {
            console.log('⏳ DOM not ready, retrying...');
            setTimeout(updateDisplay, 100);
            return;
        }
        
        console.log('✅ DOM ready, fetching counts...');
        
        // Get current counts from CountAPI (synced across all devices)
        const visitors = await trackUniqueVisitor();
        const visits = await trackTotalVisits();
        const messages = await getMessageCount();
        
        console.log('Final counts:', { visitors, visits, messages });
        
        // Calculate percentage: every 10 visits = 0.01%
        const visitorPercent = ((visits / 10) * 0.01).toFixed(2) + '%';
        
        // Update display immediately
        visitorEl.textContent = visitorPercent;
        percentEl.textContent = 'Monthly';
        messageEl.textContent = messages;
        visitEl.textContent = visits;
        
        console.log('✅ Display updated!');
    }
    
    // Initialize on page load - display immediately
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateDisplay);
    } else {
        updateDisplay();
    }
})();
