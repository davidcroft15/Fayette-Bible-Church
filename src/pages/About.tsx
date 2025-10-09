import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, BookOpen, Target, Cross, Book } from 'lucide-react'

const About: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const values = [
    {
      icon: Heart,
      title: 'Faith',
      description: 'We believe in the power of faith to transform lives and bring hope to our community.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building meaningful relationships and supporting one another in our spiritual journey.'
    },
    {
      icon: BookOpen,
      title: 'Growth',
      description: 'Continuous learning and spiritual development through Bible study and fellowship.'
    },
    {
      icon: Target,
      title: 'Service',
      description: 'Serving others with love and compassion, following Christ\'s example.'
    }
  ]

  const missionPoints = [
    {
      icon: Cross,
      title: 'Salvation',
      description: 'Bring people to salvation through Jesus Christ'
    },
    {
      icon: Book,
      title: 'Bible Teaching',
      description: 'Teach sound Bible principles that will nurture a believer\'s spiritual gifts'
    },
    {
      icon: Heart,
      title: 'Living Example',
      description: 'Teach believers how to be Christ-like by serving others'
    }
  ]

  const beliefs = [
    {
      title: 'The Bible',
      description: 'The Bible in its original documents is the inspired Word of God, the written record of His supernatural revelation of Himself to man; absolute in its authority, complete in its revelation, final in its content, and without error in any of its statements.',
      verses: 'II Timothy 3:16,17; II Peter 1:21; Matthew 5:18; John 10:35; Psalm 89:34; Hebrews 6:18'
    },
    {
      title: 'God',
      description: 'There is one God, eternally subsistent, Creator of the heavens and earth. He is triune in His nature being manifested in three Persons, the Father, the Son and the Holy Spirit.',
      verses: 'Deuteronomy 6:4; Matthew 28:19; II Corinthians 13:14; Genesis 1:1,2; Isaiah 48:16; I Timothy 3:16'
    },
    {
      title: 'Jesus Christ',
      description: 'The Lord Jesus Christ was born of the virgin Mary and became perfect Man while remaining wholly God. He gave His life on the cross as the only satisfactory payment for all sin; He was buried and three days later rose bodily and literally from the dead, thus proving His deity, and that sin has really been paid for once and for all; He is now seated at the right hand of God the Father from where He will come again.',
      verses: 'Matthew 1:18-23; Colossians 1:16-19 & 2:9,10; I Corinthians 15:3-4; Philippians 2:5-11; Luke 2:11; Romans 1:3-4; I Peter 2:24 & 3:18; Hebrews 9:28 & 10:10-14'
    },
    {
      title: 'The Holy Spirit',
      description: 'The Holy Spirit is God, being the Third Person of the Godhead. He indwells all true believers in Christ of this Church Age. He is the Comforter and the inner power of the believer. He also convicts the unbelieving world of its sin of unbelief, of its need for God\'s righteousness and of the certainty of coming judgment. He is also the Divine Author of Scripture.',
      verses: 'Acts 5:1-4; John 16:7-11; I Corinthians 6:19; II Peter 1:21'
    },
    {
      title: 'Man',
      description: 'Each member of the human race is fallen, sinful and lost. Regeneration by the Holy Spirit is absolutely essential for man\'s salvation. Immediately upon receiving Christ as Savior the believer is indwelt by the Holy Spirit and sealed by Him until the Day of Redemption.',
      verses: 'Luke 24:49; Romans 3:23; Ephesians 1:13-14; John 3:7 & 7:37-39; I Corinthians 6:19,20; Titus 3:5'
    },
    {
      title: 'The True Church',
      description: 'The True Church is comprised of all true believers of this Age. At the moment of salvation the Holy Spirit baptizes or places all true believers into the body of Christ, the Church. Water baptism, on the other hand, is not a condition for salvation, but is an outward testimony of the believer\'s intention to "walk in newness of life."',
      verses: 'Acts 1:8 & 2:1-4 & 10:47; I Corinthians 12:13 & 6:19-20; Ephesians 2:19-22 & 4:5'
    },
    {
      title: 'Salvation',
      description: 'Man is saved by the undeserved mercy of God through faith in Christ; it is a free gift, and nothing of man\'s effort or character can bring him salvation. His efforts, regardless how good or well-intended–either before or after he is saved–have nothing to do with saving him. Salvation is by the finished work of Christ and nothing can be added to it.',
      verses: 'Acts 13:38-39; Galatians 2:16; Colossians 2:13; Romans 3:22 & 4:5 & 11:6; Ephesians 2:8-9; Titus 3:5'
    },
    {
      title: 'The Believer\'s Standing and State',
      description: 'Every true child of God possesses eternal life, being justified by faith, sanctified by God, sealed with the Holy Spirit, and is safe and secure for all eternity; he cannot lose his salvation. However, a Christian can, through sin, lose his fellowship, joy, power, testimony and reward ; and thus incur the Father\'s added chastening. Relationship is eternal being established by the new birth; fellowship, however, is dependent upon knowledge of and application of God\'s Word to one\'s life. Such consistent application produces consistent spiritual growth.',
      verses: 'John 6:37,39,47; Hebrews 12:5-11; I Corinthians 3:11-17 & 5:1-5 & 11:30-32; I John 5:9-13'
    },
    {
      title: 'The Christian Life',
      description: 'A true child of God has two births: one of the flesh, the other of the Holy Spirit; thus, the believer has a flesh nature and a Spiritual nature. The flesh nature is neither good nor righteous. The Spiritual Nature does not commit any sin. The result is a warfare between the Spirit and the flesh which continues throughout one\'s life. The flesh nature of the believer does not change or improve in any way as a result of the New Birth ,but can and should be controlled and kept subdued by the indwelling Holy Spirit.',
      verses: 'John 3:3-7; Galatians 5:16-17; Romans 7:15-25 & 8:4-8; I Peter 1:23; I John 1:8,10 & 3:9 & 5:18'
    },
    {
      title: 'The Resurrections',
      description: 'There will be a resurrection of the believers and of the unbelievers; of the saved to eternal life in heaven,and of the lost to eternal conscious punishment in hell. These two resurrections are separated by at least one thousand years.',
      verses: 'Daniel 12:2; I Thessalonians 4:13-18; Matthew 25:41; Revelation 20:5-15'
    },
    {
      title: 'The Rapture and Second Coming of Christ',
      description: 'The Lord Jesus Christ will come "in the air" prior to the Tribulation and take all believers of this Church Age to Himself. He will then return to the earth after the Tribulation, with His Church, to set up His Millennial Kingdom.',
      verses: 'Luke 21:36; I Thessalonians 1:10; 4:13-5:11; I Thessalonians 2:1-8; Titus 2:11-13; Revelation 3:10.'
    },
    {
      title: 'Satan',
      description: 'Satan is a fallen angel, a personality, and the author of sin. He does not possess any of the attributes of God. He and his angels shall be eternally punished.',
      verses: 'Isaiah 14:12-15; Ezekiel 28:14-18; Matthew 25:41; Revelation 20:10'
    },
    {
      title: 'Healing',
      description: 'God can and often does heal, but physical healing is not in the Atonement, nor can healing be claimed on the basis of Atonement. God heals miraculously today when it is His perfect will to do so. At times it is God\'s will for sickness not to be removed.',
      verses: 'Psalm 119:67,71,75; II Corinthians 12:8-10; James 5:14- 16'
    },
    {
      title: 'Tongues',
      description: 'The gift of tongues (languages) was a manifestation of the Spirit\'s power solely for the demonstration of God\'s wisdom, purpose and power in the establishment of the early church, and was always in a language that was in use.',
      verses: 'Isaiah 28:11; Acts 2:6-11; I Corinthians 14:22'
    },
    {
      title: 'Grace and Law',
      description: 'The true child of God is not under the Law but under grace – saved by grace and disciplined by grace.',
      verses: 'Romans 6:14,15; 11:6; II Corinthians 3:3-17; Titus 2:11-13'
    },
    {
      title: 'Repentance',
      description: 'The word "repent" in the original Greek text of the Bible means "a change of mind or attitude." Repentance in salvation means a change of mind in the unbeliever that leads him to acceptance of God\'s way of salvation through faith in Christ alone.',
      verses: 'Matthew 21:28-32 ; Acts 20:21; Romans 2:4; II Corinthians 7:8-10'
    },
    {
      title: 'Sharing the Gospel',
      description: 'It is every Christian\'s privilege and duty to make God\'s plan of salvation clear wherever and in whatever vocation he or she may be.',
      verses: 'Matthew 28:18-20; Mark 16:15; II Corinthians 5:18-20; I Thessalonians 2:4'
    }
  ]

  const leadership = [
    {
      name: 'Steven Brondyke',
      role: 'Senior Pastor',
      image: '/images/leadership/Steven Brondyke.jpg',
      bio: 'Steven is our pastor. He also serves as the Head of School at Grace Christian Academy, our largest outreach ministry. Steven earned his undergraduate and both of his graduate degrees from Liberty University in Lynchburg, Virginia. He is married to his wife, Amanda, and they have two daughters, Hannah and Katie. Steven is passionate about preaching the truth of the gospel, teaching God\'s word, and shepherding our church body. In addition, his two areas of specialized study are Systematic Theology and Pastoral Counseling.'
    },
    {
      name: 'Chris Hanners',
      role: 'Pastor',
      image: '/images/leadership/Chris Hanners.jpg',
      bio: 'Chris is one of our pastors. He also serves as the Assistant Principal at Grace Christian Academy. Chris is passionate about people, and is also passionate about Evangelism and outreach. Chris teaches Sunday School on Sunday mornings, and he also teaches Bible at our school. His heartbeat is for making sure that young people, specifically, are confronted with the truth of the gospel, each day, and that they are shown an example of Godly Christian living.'
    },
    {
      name: 'Josh Titus',
      role: 'Worship Leader',
      image: '/images/leadership/Josh Titus.jpg',
      bio: 'Josh is our worship leader. He graduated from Liberty University and serves as the Worship Leader at Fayette Bible Church. Josh leads the worship team on Sunday mornings and also assists with the youth program. He also leads worship in chapel at Grace Christian Academy each week.'
    }
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
            }}
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}
            >
              About Our Church
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-lg"
              style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.8)' }}
            >
              A community of believers dedicated to growing in faith, serving others, 
              and sharing the love of Christ with the world.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                For over 50 years, Fayette Bible Church has been a beacon of hope and faith in our community. 
                What started as a small group of believers has grown into a vibrant congregation that serves 
                both as a place of worship and a center for Christian education.
              </p>
              <p className="text-lg text-secondary-600 mb-8 leading-relaxed">
                Our church and school work together to nurture spiritual growth, provide quality education, 
                and serve our community with love and compassion. We believe that faith and education go 
                hand in hand, preparing individuals to make a positive impact in the world.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
                  <div className="text-secondary-600">Years of Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-secondary-600">Active Members</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <img
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Church building"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The principles that guide everything we do as a church community
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Mission</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The three pillars that guide our ministry and define our purpose
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {missionPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <point.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{point.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{point.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Leadership</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Meet the dedicated leaders who guide our church community
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {leadership.map((leader, index) => (
                <motion.div
                  key={leader.name}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card text-center"
                >
                  <div className="card-body">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2">{leader.name}</h3>
                    <p className="text-primary-600 font-medium mb-4">{leader.role}</p>
                    <p className="text-secondary-600 text-sm leading-relaxed">{leader.bio}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Beliefs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Beliefs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The fundamental doctrines and principles that guide our faith and practice
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="space-y-8"
            >
              {beliefs.map((belief, index) => (
                <motion.div
                  key={belief.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.05 }}
                  className="card"
                >
                  <div className="card-body">
                    <h3 className="text-2xl font-semibold mb-4 text-primary-600">{belief.title}</h3>
                    <p className="text-secondary-700 mb-4 leading-relaxed">{belief.description}</p>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <p className="text-sm text-primary-700 font-medium">
                        <span className="font-semibold">Scripture References:</span> {belief.verses}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-12 p-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl"
            >
              <h3 className="text-2xl font-semibold mb-4 text-center">The Plan of Salvation</h3>
              <p className="text-secondary-700 mb-6 text-center">
                The general plan of salvation as believed and practiced by Fayette Bible Church:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">1</div>
                    <p className="text-secondary-700">All men are sinners. <span className="text-primary-600 font-medium">Isaiah 64:6; Romans 3:10,23</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">2</div>
                    <p className="text-secondary-700">The penalty of sin is death–separation from God. <span className="text-primary-600 font-medium">Romans 6:23; Revelation 20:15</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">3</div>
                    <p className="text-secondary-700">One must be perfect to enter Heaven. <span className="text-primary-600 font-medium">Revelation 21:27</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">4</div>
                    <p className="text-secondary-700">Man can do nothing of himself to obtain this perfection. <span className="text-primary-600 font-medium">Ephesians 2:8,9</span></p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">5</div>
                    <p className="text-secondary-700">God provided a sin-bearer in Christ and imputes His own righteousness to the one who believes in Christ. <span className="text-primary-600 font-medium">II Corinthians 5:21; I Peter 2:24</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">6</div>
                    <p className="text-secondary-700">Man must believe on the Lord Jesus Christ as the sole source of salvation in order to be saved. <span className="text-primary-600 font-medium">John 3:16; Acts 13:38,39</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">7</div>
                    <p className="text-secondary-700">The believer in Christ can be certain of his salvation now. Once saved he cannot be lost because eternal life is ETERNAL. <span className="text-primary-600 font-medium">John 10:28; I John 5:12,13</span></p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-secondary-600 mt-6 text-center italic">
                <strong>Note:</strong> These are not steps in leading a person to Christ, but a general plan that has proven successful in practice, with emphasis shifted depending on the individual's need.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="max-w-3xl mx-auto"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Join Our Community
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              We'd love to welcome you to our church family. Come as you are and discover 
              the joy of growing in faith together.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Plan Your Visit
              </a>
              <a
                href="/sermons"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Watch a Service
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
