// 기존 데모 데이터 (API 실패 시 백업용)
const weatherData = {
    '서울': {
        icon: '🌤️',
        temp: 23,
        description: '맑음',
        humidity: 65,
        wind: 12,
        gradient: 'sunny',
        hasOcean: false
    },
    '부산': {
        icon: '⛅',
        temp: 26,
        description: '구름많음',
        humidity: 72,
        wind: 8,
        gradient: 'cloudy',
        hasOcean: true,
        oceanData: {
            waveHeight: 1.2,
            waterTemp: 22,
            highTide: ['06:30', '18:45'],
            lowTide: ['00:15', '12:30'],
            visibility: 8,
            surfCondition: '보통',
            fishingCondition: '좋음',
            divingCondition: '안전',
            divingTip: '만조 시간 권장 (18:45 근처)'
        }
    },
    '제주': {
        icon: '🌧️',
        temp: 21,
        description: '비',
        humidity: 85,
        wind: 15,
        gradient: 'rainy',
        hasOcean: true,
        oceanData: {
            waveHeight: 2.1,
            waterTemp: 20,
            highTide: ['07:15', '19:30'],
            lowTide: ['01:00', '13:15'],
            visibility: 5,
            surfCondition: '나쁨',
            fishingCondition: '나쁨',
            divingCondition: '위험',
            divingTip: '파고 높음, 만조 시간 대기'
        }
    },
    '대구': {
        icon: '☀️',
        temp: 28,
        description: '맑음',
        humidity: 58,
        wind: 6,
        gradient: 'sunny',
        hasOcean: false
    },
    '인천': {
        icon: '🌫️',
        temp: 24,
        description: '안개',
        humidity: 78,
        wind: 10,
        gradient: 'cloudy',
        hasOcean: true,
        oceanData: {
            waveHeight: 0.8,
            waterTemp: 19,
            highTide: ['05:45', '18:00'],
            lowTide: ['23:30', '11:45'],
            visibility: 3,
            surfCondition: '나쁨',
            fishingCondition: '보통',
            divingCondition: '주의',
            divingTip: '시정거리 낮음, 18:00 만조 권장'
        }
    },
    '울산': {
        icon: '☀️',
        temp: 25,
        description: '맑음',
        humidity: 62,
        wind: 9,
        gradient: 'sunny',
        hasOcean: true,
        oceanData: {
            waveHeight: 1.5,
            waterTemp: 23,
            highTide: ['06:00', '18:15'],
            lowTide: ['00:00', '12:00'],
            visibility: 10,
            surfCondition: '좋음',
            fishingCondition: '매우좋음',
            divingCondition: '매우좋음',
            divingTip: '최적 조건, 18:15 만조 시간 추천'
        }
    }
};

// 로딩 상태 관리
let isLoading = false;
let currentCity = '';
let autoRefreshInterval = null;

// 방문자 카운터 관리
let visitorCounter = {
    today: 0,
    total: 0
};

// 검색 함수 (API 연동)
async function searchWeather() {
    const cityInput = document.getElementById('cityInput');
    const cityName = cityInput.value.trim();
    
    if (!cityName) {
        alert('도시명을 입력해주세요!');
        return;
    }

    // 현재 도시 저장
    currentCity = cityName;

    // 로딩 상태 표시
    setLoadingState(true);

    try {
        // API에서 실제 날씨 데이터 가져오기
        const weather = await weatherAPI.fetchWeatherData(cityName);
        updateWeatherDisplay(cityName, weather);
        
        // 자동 새로고침 시작
        startAutoRefresh();
    } catch (error) {
        console.error('날씨 검색 실패:', error);
        // API 실패 시 데모 데이터 사용
        const demoWeather = weatherData[cityName] || weatherData['부산'];
        updateWeatherDisplay(cityName, demoWeather);
    } finally {
        setLoadingState(false);
        // 입력 필드 초기화
        cityInput.value = '';
    }
}

// 자동 새로고침 시작
function startAutoRefresh() {
    // 기존 인터벌 정리
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
    
    // 5분마다 자동 새로고침
    autoRefreshInterval = setInterval(async () => {
        if (currentCity && !isLoading) {
            console.log(`${currentCity} 데이터 자동 새로고침 중...`);
            try {
                const weather = await weatherAPI.fetchWeatherData(currentCity);
                updateWeatherDisplay(currentCity, weather);
            } catch (error) {
                console.error('자동 새로고침 실패:', error);
            }
        }
    }, 5 * 60 * 1000); // 5분
}

// 자동 새로고침 중지
function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
    }
}

// 로딩 상태 설정
function setLoadingState(loading) {
    isLoading = loading;
    const searchButton = document.querySelector('button[onclick="searchWeather()"]');
    const weatherCard = document.getElementById('weatherCard');
    
    if (loading) {
        searchButton.textContent = '검색 중...';
        searchButton.disabled = true;
        weatherCard.style.opacity = '0.7';
    } else {
        searchButton.textContent = '검색';
        searchButton.disabled = false;
        weatherCard.style.opacity = '1';
    }
}

// 날씨 표시 업데이트 (API 데이터 형식에 맞게 수정)
function updateWeatherDisplay(city, weather) {
    // 날씨 카드 배경 변경
    const weatherCard = document.getElementById('weatherCard');
    const oceanCard = document.getElementById('oceanCard');
    const additionalOceanInfo = document.getElementById('additionalOceanInfo');
    
    // API 데이터 형식 확인 및 변환
    const weatherInfo = weather.current || weather;
    const gradient = weatherInfo.gradient || weather.gradient;
    
    weatherCard.className = `weather-card ${gradient} rounded-3xl p-8 text-white shadow-2xl scale-animation`;
    oceanCard.className = `ocean-card ${gradient} rounded-3xl p-8 text-white shadow-2xl scale-animation`;
    
    // 날씨 정보 업데이트
    document.getElementById('weatherIcon').textContent = weatherInfo.icon || weather.icon;
    document.getElementById('cityName').textContent = city;
    document.getElementById('temperature').textContent = `${weatherInfo.temp || weather.temp}°`;
    document.getElementById('weatherDescription').textContent = weatherInfo.sky || weather.description;
    document.getElementById('humidity').textContent = `${weatherInfo.humidity || weather.humidity}%`;
    document.getElementById('windSpeed').textContent = `${weatherInfo.wind || weather.wind} km/h`;
    
    // 바다 정보 표시/숨김
    const hasOcean = weather.hasOcean !== undefined ? weather.hasOcean : weather.hasOcean;
    
    if (hasOcean) {
        oceanCard.style.display = 'block';
        additionalOceanInfo.style.display = 'block';
        
        // 해양 정보 업데이트
        const ocean = weather.oceanData;
        document.getElementById('waveHeight').textContent = `${ocean.waveHeight}m`;
        document.getElementById('waterTemp').textContent = `${ocean.waterTemp}°C`;
        document.getElementById('highTide').textContent = ocean.highTide.join(', ');
        document.getElementById('lowTide').textContent = ocean.lowTide.join(', ');
        document.getElementById('visibility').textContent = `${ocean.visibility}km`;
        document.getElementById('surfCondition').textContent = ocean.surfCondition;
        document.getElementById('fishingCondition').textContent = ocean.fishingCondition;
        const divingElement = document.getElementById('divingCondition');
        divingElement.textContent = ocean.divingCondition;
        
        // 다이빙 조건에 따른 색상 적용
        divingElement.className = '';
        switch(ocean.divingCondition) {
            case '매우안전':
                divingElement.classList.add('diving-very-safe');
                break;
            case '안전':
                divingElement.classList.add('diving-safe');
                break;
            case '보통':
                divingElement.classList.add('diving-normal');
                break;
            case '위험':
                divingElement.classList.add('diving-dangerous');
                break;
            case '아주위험':
                divingElement.classList.add('diving-very-dangerous');
                break;
        }
        
        document.getElementById('divingTip').textContent = ocean.divingTip;
    } else {
        oceanCard.style.display = 'none';
        additionalOceanInfo.style.display = 'none';
    }
    
    // 애니메이션 효과
    weatherCard.style.transform = 'scale(0.95)';
    if (hasOcean) {
        oceanCard.style.transform = 'scale(0.95)';
    }
    
    setTimeout(() => {
        weatherCard.style.transform = 'scale(1)';
        if (hasOcean) {
            oceanCard.style.transform = 'scale(1)';
        }
    }, 100);
}

// 날짜 업데이트 함수
function updateDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);
    
    const formatDate = (date) => {
        return `${date.getMonth() + 1}월 ${date.getDate()}일`;
    };
    
    document.getElementById('todayDate').textContent = formatDate(today);
    document.getElementById('tomorrowDate').textContent = formatDate(tomorrow);
    document.getElementById('dayAfterDate').textContent = formatDate(dayAfter);
}

// 초기화 함수
async function initializeApp() {
    // 방문자 카운터 초기화
    initializeVisitorCounter();
    updateDates();
    
    // 초기 로드 시 부산 날씨 표시 (API 사용)
    try {
        const weather = await weatherAPI.fetchWeatherData('부산');
        updateWeatherDisplay('부산', weather);
        currentCity = '부산';
        
        // 자동 새로고침 시작
        startAutoRefresh();
    } catch (error) {
        console.error('초기 날씨 데이터 로드 실패:', error);
        // API 실패 시 데모 데이터 사용
        updateWeatherDisplay('부산', weatherData['부산']);
        currentCity = '부산';
    }
    
    const weatherCard = document.getElementById('weatherCard');
    const oceanCard = document.getElementById('oceanCard');
    
    // 페이드인 애니메이션 적용
    weatherCard.classList.add('fade-in');
    oceanCard.classList.add('fade-in');
    
    setTimeout(() => {
        weatherCard.classList.add('show');
        oceanCard.classList.add('show');
    }, 200);
    
    // 엔터 키로 검색 이벤트 리스너
    document.getElementById('cityInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !isLoading) {
            searchWeather();
        }
    });
}

// 방문자 카운터 초기화
function initializeVisitorCounter() {
    const today = new Date().toDateString();
    const storedToday = localStorage.getItem('visitorToday');
    const storedTotal = localStorage.getItem('visitorTotal') || '0';
    
    if (storedToday !== today) {
        // 새로운 날짜
        visitorCounter.today = 1;
        visitorCounter.total = parseInt(storedTotal) + 1;
        localStorage.setItem('visitorToday', today);
    } else {
        // 같은 날짜
        visitorCounter.today = parseInt(localStorage.getItem('visitorTodayCount') || '0') + 1;
        visitorCounter.total = parseInt(storedTotal);
    }
    
    // 로컬 스토리지에 저장
    localStorage.setItem('visitorTodayCount', visitorCounter.today.toString());
    localStorage.setItem('visitorTotal', visitorCounter.total.toString());
    
    // 화면에 표시
    updateVisitorCounter();
}

// 방문자 카운터 업데이트
function updateVisitorCounter() {
    const todayElement = document.getElementById('todayVisitors');
    const totalElement = document.getElementById('totalVisitors');
    
    if (todayElement) {
        todayElement.textContent = visitorCounter.today;
    }
    if (totalElement) {
        totalElement.textContent = visitorCounter.total;
    }
}

// API 테스트 함수
async function testAPIs() {
    console.log('=== API 테스트 시작 ===');
    
    // 기상청 API 테스트
    try {
        console.log('기상청 API 테스트...');
        const weather = await weatherAPI.fetchWeatherData('부산');
        console.log('기상청 API 결과:', weather);
    } catch (error) {
        console.error('기상청 API 테스트 실패:', error);
    }
    
    // 조위 API 테스트
    try {
        console.log('조위 API 테스트...');
        const tideData = await oceanAPI.testTideAPI('부산');
        console.log('조위 API 결과:', tideData);
    } catch (error) {
        console.error('조위 API 테스트 실패:', error);
    }
    
    console.log('=== API 테스트 완료 ===');
}

// 페이지 로드 시 초기화
window.addEventListener('load', initializeApp);
