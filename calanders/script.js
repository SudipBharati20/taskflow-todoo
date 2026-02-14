// ============================================
// CALENDAR CONVERSION ALGORITHMS
// ============================================

const CalendarConverter = {
    // Nepali calendar reference data (simplified)
    nepaliData: {
        baseNepaliYear: 2081,
        baseGregorianDate: new Date(2024, 3, 14), // April 14, 2024 = Baisakh 1, 2081
        monthDays: {
            2080: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
            2081: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
            2082: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
            2083: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30]
        }
    },

    // Gregorian to Julian Day Number
    gregorianToJD(year, month, day) {
        const a = Math.floor((14 - month) / 12);
        const y = year + 4800 - a;
        const m = month + 12 * a - 3;
        return day + Math.floor((153 * m + 2) / 5) + 365 * y + 
               Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    },

    // Julian Day Number to Gregorian
    jdToGregorian(jd) {
        const a = jd + 32044;
        const b = Math.floor((4 * a + 3) / 146097);
        const c = a - Math.floor((146097 * b) / 4);
        const d = Math.floor((4 * c + 3) / 1461);
        const e = c - Math.floor((1461 * d) / 4);
        const m = Math.floor((5 * e + 2) / 153);
        
        const day = e - Math.floor((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * Math.floor(m / 10);
        const year = 100 * b + d - 4800 + Math.floor(m / 10);
        
        return { year, month, day };
    },

    // Gregorian to Nepali Bikram Sambat
    gregorianToNepali(year, month, day) {
        const { baseNepaliYear, baseGregorianDate, monthDays } = this.nepaliData;
        const inputDate = new Date(year, month - 1, day);
        const daysDiff = Math.floor((inputDate - baseGregorianDate) / (1000 * 60 * 60 * 24));
        
        let nepaliYear = baseNepaliYear;
        let nepaliMonth = 1;
        let nepaliDay = 1;
        let daysToAdd = daysDiff;

        // Handle past dates
        if (daysToAdd < 0) {
            nepaliYear--;
            const prevYearDays = monthDays[nepaliYear] || monthDays[baseNepaliYear];
            daysToAdd += prevYearDays.reduce((a, b) => a + b, 0);
        }

        // Calculate Nepali date
        const yearDays = monthDays[nepaliYear] || monthDays[baseNepaliYear];
        
        while (daysToAdd > 0) {
            const daysInMonth = yearDays[nepaliMonth - 1] || 30;
            if (daysToAdd + nepaliDay <= daysInMonth) {
                nepaliDay += daysToAdd;
                daysToAdd = 0;
            } else {
                daysToAdd -= (daysInMonth - nepaliDay + 1);
                nepaliDay = 1;
                nepaliMonth++;
                if (nepaliMonth > 12) {
                    nepaliMonth = 1;
                    nepaliYear++;
                }
            }
        }

        return { year: nepaliYear, month: nepaliMonth, day: nepaliDay };
    },

    // Nepali Bikram Sambat to Gregorian
    nepaliToGregorian(year, month, day) {
        const { baseNepaliYear, baseGregorianDate, monthDays } = this.nepaliData;
        
        let daysToAdd = 0;
        const yearDays = monthDays[year] || monthDays[baseNepaliYear];
        
        // Add days for months
        for (let i = 0; i < month - 1; i++) {
            daysToAdd += yearDays[i];
        }
        
        // Add days
        daysToAdd += day - 1;
        
        // Add days for year difference
        const yearDiff = year - baseNepaliYear;
        if (yearDiff !== 0) {
            daysToAdd += yearDiff * 365; // Approximate
        }

        const resultDate = new Date(baseGregorianDate);
        resultDate.setDate(resultDate.getDate() + daysToAdd);
        
        return {
            year: resultDate.getFullYear(),
            month: resultDate.getMonth() + 1,
            day: resultDate.getDate()
        };
    },

    // Islamic Hijri conversions
    islamicToJD(year, month, day) {
        return Math.floor((11 * year + 3) / 30) + 354 * year + 30 * month - 
               Math.floor((month - 1) / 2) + day + 1948440 - 385;
    },

    jdToIslamic(jd) {
        const l = jd - 1948440 + 10632;
        const n = Math.floor((l - 1) / 10631);
        const l2 = l - 10631 * n + 354;
        const j = (Math.floor((10985 - l2) / 5316)) * (Math.floor((50 * l2) / 17719)) + 
                  (Math.floor(l2 / 5670)) * (Math.floor((43 * l2) / 15238));
        const l3 = l2 - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - 
                   (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
        const month = Math.floor((24 * l3) / 709);
        const day = l3 - Math.floor((709 * month) / 24);
        const year = 30 * n + j - 30;
        
        return { year, month, day };
    },

    gregorianToIslamic(year, month, day) {
        const jd = this.gregorianToJD(year, month, day);
        return this.jdToIslamic(jd);
    },

    islamicToGregorian(year, month, day) {
        const jd = this.islamicToJD(year, month, day);
        return this.jdToGregorian(jd);
    },

    // Persian (Solar Hijri) conversions
    persianToJD(year, month, day) {
        const epbase = year - (year >= 0 ? 474 : 473);
        const epyear = 474 + (epbase % 2820);
        return day + (month <= 7 ? (month - 1) * 31 : (month - 1) * 30 + 6) +
               Math.floor((epyear * 682 - 110) / 2816) + (epyear - 1) * 365 + 
               Math.floor(epbase / 2820) * 1029983 + 1948320;
    },

    jdToPersian(jd) {
        const depoch = jd - this.persianToJD(475, 1, 1);
        const cycle = Math.floor(depoch / 1029983);
        const cyear = depoch % 1029983;
        let ycycle;
        
        if (cyear < 366) {
            ycycle = 0;
        } else {
            ycycle = Math.floor((cyear - 1) / 365.2422);
        }
        
        let year = ycycle + 475;
        if (year <= 0) year--;
        year += 2820 * cycle;
        
        const yday = jd - this.persianToJD(year, 1, 1) + 1;
        const month = yday <= 186 ? Math.ceil(yday / 31) : Math.ceil((yday - 6) / 30);
        const day = jd - this.persianToJD(year, month, 1) + 1;
        
        return { year, month, day };
    },

    gregorianToPersian(year, month, day) {
        const jd = this.gregorianToJD(year, month, day);
        return this.jdToPersian(jd);
    },

    persianToGregorian(year, month, day) {
        const jd = this.persianToJD(year, month, day);
        return this.jdToGregorian(jd);
    },

    // Hebrew calendar (simplified approximation)
    gregorianToHebrew(year, month, day) {
        const hebrewYear = year + 3760;
        return { year: hebrewYear, month, day };
    },

    hebrewToGregorian(year, month, day) {
        const gregorianYear = year - 3760;
        return { year: gregorianYear, month, day };
    },

    // Ethiopian calendar (simplified approximation)
    gregorianToEthiopian(year, month, day) {
        const ethiopianYear = year - 7;
        return { year: ethiopianYear, month, day };
    },

    ethiopianToGregorian(year, month, day) {
        const gregorianYear = year + 7;
        return { year: gregorianYear, month, day };
    },

    // Chinese Lunar calendar (simplified approximation)
    gregorianToChinese(year, month, day) {
        const chineseYear = year - 2637;
        return { year: chineseYear, month, day };
    },

    chineseToGregorian(year, month, day) {
        const gregorianYear = year + 2637;
        return { year: gregorianYear, month, day };
    }
};

// ============================================
// CALENDAR NAMES AND METADATA
// ============================================

const calendarMetadata = {
    gregorian: { name: 'Gregorian', flag: '🇬🇧', description: 'Western Calendar' },
    nepali: { name: 'Bikram Sambat', flag: '🇳🇵', description: 'Nepali Calendar' },
    islamic: { name: 'Hijri', flag: '☪️', description: 'Islamic Calendar' },
    persian: { name: 'Persian', flag: '🇮🇷', description: 'Solar Hijri' },
    hebrew: { name: 'Hebrew', flag: '✡️', description: 'Jewish Calendar' },
    ethiopian: { name: 'Ethiopian', flag: '🇪🇹', description: 'Ethiopian Calendar' },
    chinese: { name: 'Chinese', flag: '🇨🇳', description: 'Lunar Calendar' }
};

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
    themeToggle: document.getElementById('themeToggle'),
    sourceCalendar: document.getElementById('sourceCalendar'),
    targetCalendar: document.getElementById('targetCalendar'),
    gregorianDate: document.getElementById('gregorianDate'),
    customYear: document.getElementById('customYear'),
    customMonth: document.getElementById('customMonth'),
    customDay: document.getElementById('customDay'),
    gregorianWrapper: document.getElementById('gregorianInputWrapper'),
    customWrapper: document.getElementById('customInputWrapper'),
    swapBtn: document.getElementById('swapBtn'),
    convertBtn: document.getElementById('convertBtn'),
    resultContainer: document.getElementById('resultContainer'),
    resultDate: document.getElementById('resultDate'),
    resultDetails: document.getElementById('resultDetails'),
    todayGrid: document.getElementById('todayGrid'),
    historyContainer: document.getElementById('historyContainer'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn')
};

// ============================================
// INITIALIZATION
// ============================================

function init() {
    // Set today's date
    elements.gregorianDate.valueAsDate = new Date();
    
    // Load theme
    loadTheme();
    
    // Display today's dates
    displayTodayDates();
    
    // Load history
    loadHistory();
    
    // Event listeners
    attachEventListeners();
}

// ============================================
// EVENT LISTENERS
// ============================================

function attachEventListeners() {
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.sourceCalendar.addEventListener('change', updateDateInput);
    elements.swapBtn.addEventListener('click', swapCalendars);
    elements.convertBtn.addEventListener('click', convertDate);
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
}

// ============================================
// THEME TOGGLE
// ============================================

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    elements.themeToggle.querySelector('.theme-icon').textContent = 
        newTheme === 'dark' ? '☀️' : '🌙';
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    elements.themeToggle.querySelector('.theme-icon').textContent = 
        savedTheme === 'dark' ? '☀️' : '🌙';
}

// ============================================
// DATE INPUT HANDLING
// ============================================

function updateDateInput() {
    const source = elements.sourceCalendar.value;
    
    if (source === 'gregorian') {
        elements.gregorianWrapper.classList.remove('hidden');
        elements.customWrapper.classList.add('hidden');
    } else {
        elements.gregorianWrapper.classList.add('hidden');
        elements.customWrapper.classList.remove('hidden');
        
        // Clear custom inputs
        elements.customYear.value = '';
        elements.customMonth.value = '';
        elements.customDay.value = '';
    }
}

// ============================================
// SWAP CALENDARS
// ============================================

function swapCalendars() {
    const temp = elements.sourceCalendar.value;
    elements.sourceCalendar.value = elements.targetCalendar.value;
    elements.targetCalendar.value = temp;
    updateDateInput();
}

// ============================================
// CONVERT DATE
// ============================================

function convertDate() {
    const source = elements.sourceCalendar.value;
    const target = elements.targetCalendar.value;
    
    let sourceYear, sourceMonth, sourceDay;
    
    // Get source date
    if (source === 'gregorian') {
        const dateValue = elements.gregorianDate.value;
        if (!dateValue) {
            showNotification('Please select a date', 'error');
            return;
        }
        const date = new Date(dateValue);
        sourceYear = date.getFullYear();
        sourceMonth = date.getMonth() + 1;
        sourceDay = date.getDate();
    } else {
        sourceYear = parseInt(elements.customYear.value);
        sourceMonth = parseInt(elements.customMonth.value);
        sourceDay = parseInt(elements.customDay.value);
        
        if (!sourceYear || !sourceMonth || !sourceDay) {
            showNotification('Please enter year, month, and day', 'error');
            return;
        }
        
        if (sourceMonth < 1 || sourceMonth > 12 || sourceDay < 1 || sourceDay > 31) {
            showNotification('Please enter valid month (1-12) and day (1-31)', 'error');
            return;
        }
    }
    
    // Convert to Gregorian first
    let gregorianDate = { year: sourceYear, month: sourceMonth, day: sourceDay };
    
    if (source !== 'gregorian') {
        gregorianDate = convertToGregorian(source, sourceYear, sourceMonth, sourceDay);
    }
    
    // Convert from Gregorian to target
    let result;
    if (target === 'gregorian') {
        result = gregorianDate;
    } else {
        result = convertFromGregorian(target, gregorianDate.year, gregorianDate.month, gregorianDate.day);
    }
    
    // Display result
    displayResult(source, target, sourceYear, sourceMonth, sourceDay, result);
    
    // Add to history
    addToHistory(source, target, sourceYear, sourceMonth, sourceDay, result);
}

function convertToGregorian(calendar, year, month, day) {
    switch(calendar) {
        case 'nepali':
            return CalendarConverter.nepaliToGregorian(year, month, day);
        case 'islamic':
            return CalendarConverter.islamicToGregorian(year, month, day);
        case 'persian':
            return CalendarConverter.persianToGregorian(year, month, day);
        case 'hebrew':
            return CalendarConverter.hebrewToGregorian(year, month, day);
        case 'ethiopian':
            return CalendarConverter.ethiopianToGregorian(year, month, day);
        case 'chinese':
            return CalendarConverter.chineseToGregorian(year, month, day);
        default:
            return { year, month, day };
    }
}

function convertFromGregorian(calendar, year, month, day) {
    switch(calendar) {
        case 'nepali':
            return CalendarConverter.gregorianToNepali(year, month, day);
        case 'islamic':
            return CalendarConverter.gregorianToIslamic(year, month, day);
        case 'persian':
            return CalendarConverter.gregorianToPersian(year, month, day);
        case 'hebrew':
            return CalendarConverter.gregorianToHebrew(year, month, day);
        case 'ethiopian':
            return CalendarConverter.gregorianToEthiopian(year, month, day);
        case 'chinese':
            return CalendarConverter.gregorianToChinese(year, month, day);
        default:
            return { year, month, day };
    }
}

// ============================================
// DISPLAY RESULT
// ============================================

function displayResult(source, target, srcYear, srcMonth, srcDay, result) {
    const sourceName = calendarMetadata[source].name;
    const targetName = calendarMetadata[target].name;
    
    elements.resultDate.textContent = `${result.day}/${result.month}/${result.year}`;
    elements.resultDetails.textContent = 
        `${sourceName}: ${srcDay}/${srcMonth}/${srcYear} = ${targetName}: ${result.day}/${result.month}/${result.year}`;
    
    elements.resultContainer.classList.remove('hidden');
    
    // Scroll to result
    elements.resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================
// TODAY'S DATES
// ============================================

function displayTodayDates() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    
    const calendars = ['gregorian', 'nepali', 'islamic', 'persian', 'hebrew', 'ethiopian'];
    
    elements.todayGrid.innerHTML = calendars.map(calendar => {
        let date;
        if (calendar === 'gregorian') {
            date = { year, month, day };
        } else {
            date = convertFromGregorian(calendar, year, month, day);
        }
        
        const meta = calendarMetadata[calendar];
        
        return `
            <div class="today-item">
                <span class="today-flag">${meta.flag}</span>
                <div class="today-name">${meta.name}</div>
                <div class="today-date">${date.day}/${date.month}/${date.year}</div>
            </div>
        `;
    }).join('');
}

// ============================================
// HISTORY MANAGEMENT
// ============================================

function addToHistory(source, target, srcYear, srcMonth, srcDay, result) {
    const history = JSON.parse(localStorage.getItem('conversionHistory') || '[]');
    
    const entry = {
        source: calendarMetadata[source].name,
        sourceFlag: calendarMetadata[source].flag,
        target: calendarMetadata[target].name,
        targetFlag: calendarMetadata[target].flag,
        sourceDate: `${srcDay}/${srcMonth}/${srcYear}`,
        targetDate: `${result.day}/${result.month}/${result.year}`,
        timestamp: new Date().toLocaleString()
    };
    
    history.unshift(entry);
    localStorage.setItem('conversionHistory', JSON.stringify(history.slice(0, 10)));
    
    loadHistory();
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('conversionHistory') || '[]');
    
    if (history.length === 0) {
        elements.historyContainer.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">🔍</span>
                <p>No conversions yet. Try converting a date above!</p>
            </div>
        `;
        return;
    }
    
    elements.historyContainer.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-conversion">
                <span class="history-from">${item.sourceFlag} ${item.source}</span>
                <span class="history-date">${item.sourceDate}</span>
                <span class="history-arrow">→</span>
                <span class="history-to">${item.targetFlag} ${item.target}</span>
                <span class="history-date">${item.targetDate}</span>
            </div>
            <div class="history-time">${item.timestamp}</div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all conversion history?')) {
        localStorage.removeItem('conversionHistory');
        loadHistory();
        showNotification('History cleared successfully', 'success');
    }
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
    // Simple alert for now - can be enhanced with custom notification UI
    alert(message);
}

// ============================================
// START APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', init);