//честно говоря, мне привычнее coposition api, но по условию не совсем понятно, нужно было для версий 2+ или можно было как удобно, по этому вот вариант и для vue 2

const calendar = {
    props: {
        lang: {
            type: String,
            default: 'ru-RU'
        },
        'start-date': {
            type: String,
            default: () => new Date().toISOString().split('T')[0]
        }
    },
    data() {
        return {
            currentDate: new Date(this.startDate),
            selectedDate: new Date(this.startDate),
        }
    },
    computed: {
        weekdays() {
            const formatter = new Intl.DateTimeFormat(this.lang, { weekday: 'short' });
            const days = [];
            
            for (let i = 1; i < 8; i++) { // 0-7 для европейского календаря
                const date = new Date(2025, 8, i );
                days.push(formatter.format(date));
            }
            return days;
        },
        currentMonthYear() {
            return this.currentDate.toLocaleDateString(this.lang, { 
                month: 'long', 
                year: 'numeric' 
            });
        },
        calendarDays() {
            const year = this.currentDate.getFullYear();
            const month = this.currentDate.getMonth();
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const days = [];

            let firstDayOfWeek = firstDay.getDay();
            if (!firstDayOfWeek) firstDayOfWeek = 7;
            
            for (let i = 1; i < firstDayOfWeek; i++) {
                days.push(null);
            }
            
            for (let i = 1; i <= lastDay.getDate(); i++) {
                const date = new Date(year, month, i);
                days.push({
                    date,
                    isToday: this.isToday(date)
                });
            }
            
            while (days.length % 7) {
                days.push(null);
            }
            
            return days;
        }
    },
    methods: {
        isToday(date) {
            const today = new Date();
            return date.toDateString() === today.toDateString();
        },
        changeMonth(next) {
            this.currentDate = new Date(
                this.currentDate.getFullYear(),
                this.currentDate.getMonth() + (next ? 1 : -1), 
                1
            );
        },
        selectDate(date) {
            this.selectedDate = date;
            console.log('Выбрана дата:', date.toLocaleDateString(this.lang));
        },
    },
    template: `
        <div class="calendar-container">
            <div class="calendar-header">
                <div class="navigation">
                    <button @click="changeMonth(false)" class="nav-btn">‹</button>
                    <div>{{ currentMonthYear }}</div>
                    <button @click="changeMonth(true)" class="nav-btn">›</button>
                </div>
            </div>
            
            <div class="weekdays">
                <div class="weekday" v-for="day in weekdays" :key="day">{{ day }}</div>
            </div>
            
            <div class="calendar-grid">
                <div 
                    v-for="(day, index) in calendarDays" 
                    :key="day ? day.date.toString() : 'empty-' + index"
                    class="calendar-day"
                    :class="{
                        'selected': day && (day.date.toDateString() === selectedDate.toDateString()),
                        'today': day && day.isToday
                    }"
                    @click="day && selectDate(day.date)"
                >
                    {{ day ? day.date.getDate() : '' }}
                </div>
            </div>
        </div>
    `
};