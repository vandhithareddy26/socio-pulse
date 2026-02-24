// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for "See it in Action" button
    const heroButton = document.querySelector('.hero-cta-button');
    if (heroButton) {
        heroButton.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        window.scrollTo({
                    top: targetSection.offsetTop - 80, // Account for fixed header
                    behavior: 'smooth'
                });
            }
        });
    }

    // Demo dashboard functionality
    const topicFilter = document.getElementById('topic-filter');
    const categoryFilter = document.getElementById('category-filter');
    const timeFilter = document.getElementById('time-filter');
    const totalMentions = document.getElementById('total-mentions');
    const sentimentScore = document.getElementById('sentiment-score');
    const engagementRate = document.getElementById('engagement-rate');

    // Category data for movies and sports
    const categoryData = {
        movies: [
            { value: 'all', text: 'All Movie Categories' },
            { value: 'action', text: '🎬 Action & Blockbusters' },
            { value: 'comedy', text: '😂 Comedy & Stand-up' },
            { value: 'drama', text: '🎭 Drama & Oscar Contenders' },
            { value: 'horror', text: '👻 Horror & Thrillers' },
            { value: 'scifi', text: '🚀 Science Fiction' },
            { value: 'fantasy', text: '🧙 Fantasy & Epic Sagas' },
            { value: 'animation', text: '🎨 Animation & Anime' },
            { value: 'documentary', text: '📽️ Documentary' }
        ],
        sports: [
            { value: 'all', text: 'All Sports Categories' },
            { value: 'football', text: '⚽ Football (Soccer)' },
            { value: 'basketball', text: '🏀 Basketball' },
            { value: 'cricket', text: '🏏 Cricket' },
            { value: 'tennis', text: '🎾 Tennis' },
            { value: 'hockey', text: '🏑 Field Hockey' },
            { value: 'american-football', text: '🏈 American Football' },
            { value: 'baseball', text: '⚾ Baseball' },
            { value: 'rugby', text: '🏉 Rugby' },
            { value: 'golf', text: '⛳ Golf' },
            { value: 'motorsports', text: '🏎️ Motorsports (F1, MotoGP)' },
            { value: 'boxing', text: '🥊 Boxing' },
            { value: 'mma', text: '🥋 Mixed Martial Arts' },
            { value: 'cycling', text: '🚴 Cycling' },
            { value: 'badminton', text: '🏸 Badminton' },
            { value: 'swimming', text: '🏊 Swimming' },
            { value: 'esports', text: '🎮 Esports & Gaming' },
            { value: 'wrestling', text: '🤼 Wrestling' },
            { value: 'table-tennis', text: '🏓 Table Tennis' },
            { value: 'volleyball', text: '🏐 Volleyball' }
        ],
        general: [
            { value: 'all', text: 'All General Topics' },
            { value: 'technology', text: '💻 Technology' },
            { value: 'politics', text: '🏛️ Politics' },
            { value: 'business', text: '💼 Business' },
            { value: 'entertainment', text: '🎭 Entertainment' },
            { value: 'lifestyle', text: '🌟 Lifestyle' },
            { value: 'news', text: '📰 News' }
        ]
    };

    // Update category options based on selected topic
    function updateCategoryOptions() {
        const selectedTopic = topicFilter.value;
        const categories = categoryData[selectedTopic] || categoryData.general;
        
        // Clear existing options
        categoryFilter.innerHTML = '';
        
        // Add new options
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.value;
            option.textContent = category.text;
            categoryFilter.appendChild(option);
        });
    }

    // API Configuration
    const API_BASE_URL = 'http://localhost:3000/api';
    let isApiConnected = false;

    // Check API connection
    async function checkApiConnection() {
        try {
            const response = await fetch(`${API_BASE_URL}/health`);
            if (response.ok) {
                isApiConnected = true;
                console.log('✅ Connected to Socio Pulse API');
            }
        } catch (error) {
            console.log('⚠️ API not available, using demo data');
            isApiConnected = false;
        }
    }

    // Fetch real data from API
    async function fetchRealData(topic, timeRange) {
        try {
            const response = await fetch(`${API_BASE_URL}/dashboard/data?topic=${topic}&timeRange=${timeRange}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching real data:', error);
            return null;
        }
    }

    // Sample data for different topics and time periods (fallback)
    const demoData = {
        movies: {
            '1h': { mentions: '1,234,567', sentiment: '78%', engagement: '4.2%' },
            '24h': { mentions: '8,456,789', sentiment: '82%', engagement: '5.1%' },
            '7d': { mentions: '45,678,901', sentiment: '75%', engagement: '3.8%' }
        },
        sports: {
            '1h': { mentions: '2,345,678', sentiment: '85%', engagement: '6.3%' },
            '24h': { mentions: '12,345,678', sentiment: '88%', engagement: '7.2%' },
            '7d': { mentions: '67,890,123', sentiment: '82%', engagement: '5.9%' }
        },
        general: {
            '1h': { mentions: '5,678,901', sentiment: '72%', engagement: '3.1%' },
            '24h': { mentions: '34,567,890', sentiment: '74%', engagement: '3.8%' },
            '7d': { mentions: '234,567,890', sentiment: '71%', engagement: '3.5%' }
        }
    };

    async function updateDashboard() {
        const topic = topicFilter ? topicFilter.value : 'movies';
        const category = categoryFilter ? categoryFilter.value : 'all';
        const time = timeFilter ? timeFilter.value : '1h';
        
        if (isApiConnected) {
            // Try to fetch real data
            const realData = await fetchRealData(topic, time, category);
            if (realData) {
                if (totalMentions) totalMentions.textContent = realData.totalMentions.toLocaleString();
                if (sentimentScore) sentimentScore.textContent = realData.sentimentScore + '%';
                if (engagementRate) engagementRate.textContent = realData.engagementRate + '%';
                
                // Update trending topics
                const trendingList = document.querySelector('.trending-list');
                if (trendingList && realData.trendingTopics) {
                    trendingList.innerHTML = '';
                    realData.trendingTopics.forEach(topic => {
                        const trendItem = document.createElement('div');
                        trendItem.className = 'trend-item trending';
                        trendItem.innerHTML = `
                            <span class="trend-rank">${realData.trendingTopics.indexOf(topic) + 1}</span>
                            <span class="trend-text">${topic}</span>
                            <span class="trend-count">${Math.floor(Math.random() * 2000000 + 500000).toLocaleString()}</span>
                        `;
                        trendingList.appendChild(trendItem);
                    });
                }
                return;
            }
        }
        
        // Fallback to demo data with category-specific trending topics
        const trendingTopics = getTrendingTopics(topic, category);
        
        if (demoData[topic] && demoData[topic][time]) {
            const data = demoData[topic][time];
            
            if (totalMentions) totalMentions.textContent = data.mentions;
            if (sentimentScore) sentimentScore.textContent = data.sentiment;
            if (engagementRate) engagementRate.textContent = data.engagement;
            
            // Update trending topics
            const trendingList = document.querySelector('.trending-list');
            if (trendingList) {
                trendingList.innerHTML = '';
                trendingTopics.forEach((topic, index) => {
                    const trendItem = document.createElement('div');
                    trendItem.className = 'trend-item trending';
                    trendItem.innerHTML = `
                        <span class="trend-rank">${index + 1}</span>
                        <span class="trend-text">${topic}</span>
                        <span class="trend-count">${Math.floor(Math.random() * 2000000 + 500000).toLocaleString()}</span>
                    `;
                    trendingList.appendChild(trendItem);
                });
            }
        }
    }

    // Get trending topics based on topic and category
    function getTrendingTopics(topic, category) {
        const trendingData = {
            movies: {
                all: ['#NewMovieRelease', '#OscarContender', '#BoxOfficeHit', '#MovieReview', '#CinemaExperience'],
                action: ['#MarvelMovie', '#ActionSequence', '#Blockbuster', '#Superhero', '#Explosion'],
                comedy: ['#ComedySpecial', '#StandUp', '#FunnyMovie', '#LaughOutLoud', '#ComedyFestival'],
                drama: ['#OscarContender', '#DramaFilm', '#AwardSeason', '#CriticsChoice', '#FilmFestival'],
                horror: ['#HorrorMovie', '#ScaryMovie', '#Thriller', '#Halloween', '#Suspense'],
                scifi: ['#SciFiMovie', '#SpaceEpic', '#FutureTech', '#Alien', '#Dystopian'],
                fantasy: ['#FantasyMovie', '#Magic', '#EpicSaga', '#FantasyWorld', '#MythicalCreature'],
                animation: ['#AnimatedMovie', '#Disney', '#Pixar', '#Anime', '#Cartoon'],
                documentary: ['#Documentary', '#TrueStory', '#RealLife', '#Investigation', '#Biography']
            },
            sports: {
                all: ['#Championship', '#SportsNews', '#Athlete', '#GameDay', '#Victory'],
                football: ['#WorldCup', '#ChampionsLeague', '#PremierLeague', '#Football', '#Soccer'],
                basketball: ['#NBA', '#Basketball', '#Playoffs', '#Championship', '#BasketballGame'],
                cricket: ['#Cricket', '#IPL', '#WorldCup', '#TestMatch', '#CricketFever'],
                tennis: ['#Tennis', '#Wimbledon', '#USOpen', '#FrenchOpen', '#AustralianOpen'],
                hockey: ['#Hockey', '#WorldCup', '#Olympics', '#HockeyGame', '#Championship'],
                'american-football': ['#NFL', '#SuperBowl', '#Football', '#Playoffs', '#Championship'],
                baseball: ['#Baseball', '#MLB', '#WorldSeries', '#BaseballGame', '#Championship'],
                rugby: ['#Rugby', '#WorldCup', '#RugbyChampionship', '#RugbyGame', '#SixNations'],
                golf: ['#Golf', '#Masters', '#PGA', '#GolfTournament', '#GolfChampionship'],
                motorsports: ['#F1', '#Formula1', '#MotoGP', '#Racing', '#GrandPrix'],
                boxing: ['#Boxing', '#FightNight', '#Championship', '#BoxingMatch', '#Knockout'],
                mma: ['#UFC', '#MMA', '#FightNight', '#Championship', '#MixedMartialArts'],
                cycling: ['#Cycling', '#TourDeFrance', '#CyclingRace', '#BikeRace', '#CyclingChampionship'],
                badminton: ['#Badminton', '#WorldChampionship', '#BadmintonMatch', '#Shuttlecock', '#BadmintonGame'],
                swimming: ['#Swimming', '#Olympics', '#SwimmingChampionship', '#SwimmingMeet', '#Pool'],
                esports: ['#Esports', '#Gaming', '#GamingTournament', '#ProGaming', '#GamingChampionship'],
                wrestling: ['#Wrestling', '#WWE', '#WrestleMania', '#WrestlingMatch', '#WrestlingChampionship'],
                'table-tennis': ['#TableTennis', '#PingPong', '#TableTennisMatch', '#Paddle', '#TableTennisGame'],
                volleyball: ['#Volleyball', '#VolleyballMatch', '#VolleyballGame', '#Spike', '#VolleyballChampionship']
            },
            general: {
                all: ['#Trending', '#News', '#Viral', '#Popular', '#HotTopic'],
                technology: ['#Tech', '#AI', '#Innovation', '#Digital', '#Technology'],
                politics: ['#Politics', '#Election', '#Government', '#Policy', '#Political'],
                business: ['#Business', '#Economy', '#Finance', '#Market', '#Corporate'],
                entertainment: ['#Entertainment', '#Celebrity', '#Showbiz', '#Hollywood', '#Entertainment'],
                lifestyle: ['#Lifestyle', '#Fashion', '#Food', '#Travel', '#Wellness'],
                news: ['#BreakingNews', '#News', '#Update', '#Report', '#Journalism']
            }
        };
        
        return trendingData[topic]?.[category] || trendingData[topic]?.all || trendingData.general.all;
    }

    // Add event listeners for filters
    if (topicFilter) {
        topicFilter.addEventListener('change', function() {
            updateCategoryOptions();
            updateDashboard();
        });
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', updateDashboard);
    }
    if (timeFilter) {
        timeFilter.addEventListener('change', updateDashboard);
    }

    // Initialize API connection and dashboard
    checkApiConnection().then(() => {
        updateCategoryOptions();
        updateDashboard();
    });

    // Interactive demo functionality
    const aiDemoBtn = document.getElementById('ai-demo-btn');
    const aiDemoResult = document.getElementById('ai-demo-result');
    
    if (aiDemoBtn && aiDemoResult) {
        aiDemoBtn.addEventListener('click', function() {
            // Show loading animation
            aiDemoResult.style.display = 'block';
            aiDemoBtn.textContent = '🤖 Analyzing...';
            aiDemoBtn.disabled = true;
            
            // Simulate AI analysis
            setTimeout(() => {
                aiDemoResult.innerHTML = `
                    <div class="analysis-complete">
                        <h4>🎉 Analysis Complete!</h4>
                        <p>AI processed <strong>2.3M</strong> social media posts and found:</p>
                        <ul style="text-align: left; margin: 1rem 0;">
                            <li>📈 <strong>Positive sentiment:</strong> 73%</li>
                            <li>🔥 <strong>Trending topics:</strong> 12 identified</li>
                            <li>👥 <strong>Engagement rate:</strong> 4.2%</li>
                            <li>⏱️ <strong>Processing time:</strong> 0.8 seconds</li>
                        </ul>
                        <button class="demo-trigger" onclick="this.parentElement.parentElement.style.display='none'">Try Again</button>
                    </div>
                `;
                aiDemoBtn.textContent = '🤖 Try AI Analysis';
                aiDemoBtn.disabled = false;
            }, 3000);
        });
    }

    // Dashboard controls functionality
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const refreshBtn = document.getElementById('refresh-btn');
    const exportBtn = document.getElementById('export-btn');
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            const dashboard = document.querySelector('.demo-dashboard');
            if (dashboard.requestFullscreen) {
                dashboard.requestFullscreen();
            }
        });
    }
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.style.transform = 'rotate(360deg)';
            updateDashboard();
            setTimeout(() => {
                this.style.transform = 'rotate(0deg)';
            }, 1000);
        });
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            // Simulate data export
            const data = {
                timestamp: new Date().toISOString(),
                topic: topicFilter ? topicFilter.value : 'movies',
                category: categoryFilter ? categoryFilter.value : 'all',
                timeRange: timeFilter ? timeFilter.value : '1h',
                metrics: {
                    mentions: totalMentions ? totalMentions.textContent : '0',
                    sentiment: sentimentScore ? sentimentScore.textContent : '0%',
                    engagement: engagementRate ? engagementRate.textContent : '0%'
                }
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `socio-pulse-data-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    // Simulate real-time updates
    setInterval(function() {
        if (totalMentions) {
            const currentMentions = parseInt(totalMentions.textContent.replace(/,/g, ''));
            const newMentions = currentMentions + Math.floor(Math.random() * 1000);
            totalMentions.textContent = newMentions.toLocaleString();
        }
    }, 5000);

    // Newsletter form handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing! You\'ll receive our latest insights and updates.');
                this.reset();
            }
        });
    }

    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
            behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Pricing toggle functionality
    const billingToggle = document.getElementById('billing-toggle');
    if (billingToggle) {
        billingToggle.addEventListener('change', function() {
            const monthlyPrices = document.querySelectorAll('.monthly-price');
            const annualPrices = document.querySelectorAll('.annual-price');
            
            if (this.checked) {
                // Show annual prices
                monthlyPrices.forEach(price => price.style.display = 'none');
                annualPrices.forEach(price => price.style.display = 'inline');
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => price.style.display = 'inline');
                annualPrices.forEach(price => price.style.display = 'none');
            }
        });
    }

    // FAQ accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        const answer = item.querySelector('p');
        
        if (question && answer) {
            // Initially hide answers
            answer.style.display = 'none';
            
            question.addEventListener('click', function() {
                const isVisible = answer.style.display === 'block';
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('p');
                    if (otherAnswer) {
                        otherAnswer.style.display = 'none';
                    }
                });
                
                // Toggle current item
                answer.style.display = isVisible ? 'none' : 'block';
            });
            
            // Add cursor pointer to questions
            question.style.cursor = 'pointer';
        }
    });

    // Blog category filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    const blogPosts = document.querySelectorAll('.blog-post');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter blog posts
            blogPosts.forEach(post => {
                if (category === 'all' || post.getAttribute('data-category') === category) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We\'ll get back to you within 24 hours.');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Newsletter form handling (large version)
    const newsletterFormLarge = document.querySelector('.newsletter-form-large');
    if (newsletterFormLarge) {
        newsletterFormLarge.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                this.reset();
            }
        });
    }
});