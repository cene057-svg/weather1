// 샘플 날씨 및 해양 데이터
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

function searchWeather() {
    const cityInput = document.getElementById('cityInput');
    const cityName = cityInput.value.trim();
    
    if (!cityName) {
        alert('도시명을 입력해주세요!');
        return;
    }

    const weather = weatherData[cityName] || weatherData['부산'];
    updateWeatherDisplay(cityName, weather);
    
    // 입력 필드 초기화
    cityInput.value = '';
}

function updateWeatherDisplay(city, weather) {
    // 날씨 카드 배경 변경
    const weatherCard = document.getElementById('weatherCard');
    const oceanCard = document.getElementById('oceanCard');
    const additionalOceanInfo = document.getElementById('additionalOceanInfo');
    
    weatherCard.className = `weather-card ${weather.gradient} rounded-3xl p-8 text-white shadow-2xl scale-animation`;
    oceanCard.className = `ocean-card ${weather.gradient} rounded-3xl p-8 text-white shadow-2xl scale-animation`;
    
    // 날씨 정보 업데이트
    document.getElementById('weatherIcon').textContent = weather.icon;
    document.getElementById('cityName').textContent = city;
    document.getElementById('temperature').textContent = `${weather.temp}°`;
    document.getElementById('weatherDescription').textContent = weather.description;
    document.getElementById('humidity').textContent = `${weather.humidity}%`;
    document.getElementById('windSpeed').textContent = `${weather.wind} km/h`;
    
    // 바다 정보 표시/숨김
    if (weather.hasOcean) {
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
        document.getElementById('divingCondition').textContent = ocean.divingCondition;
        document.getElementById('divingTip').textContent = ocean.divingTip;
    } else {
        oceanCard.style.display = 'none';
        additionalOceanInfo.style.display = 'none';
    }
    
    // 애니메이션 효과
    weatherCard.style.transform = 'scale(0.95)';
    if (weather.hasOcean) {
        oceanCard.style.transform = 'scale(0.95)';
    }
    
    setTimeout(() => {
        weatherCard.style.transform = 'scale(1)';
        if (weather.hasOcean) {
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
function initializeApp() {
    updateDates();
    updateWeatherDisplay('부산', weatherData['부산']);
    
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
        if (e.key === 'Enter') {
            searchWeather();
        }
    });
}

// 페이지 로드 시 초기화
window.addEventListener('load', initializeApp);
