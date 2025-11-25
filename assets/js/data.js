// Educational content database
const subjects = {
    math: {
        name: 'Mathematics',
        icon: '📐',
        lessons: [
            {
                id: 1,
                title: 'Basic Algebra',
                content: `<h3>Introduction to Algebra</h3>
                <p>Algebra ay isang branch ng mathematics na gumagamit ng symbols at letters para sa numbers. Sa algebraic expressions, ginagamit natin ang variables (x, y, z) upang kumatawan sa unknown values.</p>
                <h4>Basic Concepts:</h4>
                <ul>
                    <li><strong>Variables:</strong> Letters na kumakatawan sa numbers (x, y, z)</li>
                    <li><strong>Constants:</strong> Fixed numbers (1, 2, 3, etc.)</li>
                    <li><strong>Coefficients:</strong> Numbers na nakamultiply sa variables</li>
                </ul>
                <h4>Solving Simple Equations:</h4>
                <p>Example: 2x + 5 = 15</p>
                <ol>
                    <li>Ibawas ang 5 sa both sides: 2x = 10</li>
                    <li>I-divide ang both sides sa 2: x = 5</li>
                </ol>
                <p><strong>Answer: x = 5</strong></p>`,
                quiz: [
                    {
                        question: 'Ano ang value ng x sa equation na 3x + 6 = 21?',
                        options: ['x = 3', 'x = 5', 'x = 7', 'x = 9'],
                        correct: 1
                    },
                    {
                        question: 'Kung 2y - 4 = 10, ano ang y?',
                        options: ['y = 5', 'y = 6', 'y = 7', 'y = 8'],
                        correct: 2
                    },
                    {
                        question: 'Simplify: 4x + 3x',
                        options: ['7x', '7x²', '12x', 'x + 7'],
                        correct: 0
                    }
                ]
            },
            {
                id: 2,
                title: 'Geometry Basics',
                content: `<h3>Introduction to Geometry</h3>
                <p>Geometry ay nag-aaral ng shapes, sizes, at properties ng figures at spaces.</p>
                <h4>Basic Shapes:</h4>
                <ul>
                    <li><strong>Triangle:</strong> 3 sides, sum of angles = 180°</li>
                    <li><strong>Rectangle:</strong> 4 sides, opposite sides equal, all angles 90°</li>
                    <li><strong>Circle:</strong> All points equidistant from center</li>
                </ul>
                <h4>Important Formulas:</h4>
                <ul>
                    <li>Area of Rectangle = length × width</li>
                    <li>Area of Triangle = ½ × base × height</li>
                    <li>Area of Circle = πr²</li>
                    <li>Circumference = 2πr</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Ano ang sum ng angles sa isang triangle?',
                        options: ['90°', '180°', '270°', '360°'],
                        correct: 1
                    },
                    {
                        question: 'Ano ang area ng rectangle na may length 5 at width 3?',
                        options: ['8', '15', '30', '25'],
                        correct: 1
                    },
                    {
                        question: 'Kung ang radius ng circle ay 7, ano ang diameter?',
                        options: ['3.5', '7', '14', '21'],
                        correct: 2
                    }
                ]
            },
            {
                id: 3,
                title: 'Trigonometry Fundamentals',
                content: `<h3>Introduction to Trigonometry</h3>
                <p>Trigonometry ay nag-aaral ng relationships between angles and sides ng triangles.</p>
                <h4>Basic Trigonometric Ratios:</h4>
                <ul>
                    <li><strong>Sine (sin):</strong> opposite/hypotenuse</li>
                    <li><strong>Cosine (cos):</strong> adjacent/hypotenuse</li>
                    <li><strong>Tangent (tan):</strong> opposite/adjacent</li>
                </ul>
                <h4>SOH-CAH-TOA Mnemonic:</h4>
                <ul>
                    <li>SOH: Sine = Opposite/Hypotenuse</li>
                    <li>CAH: Cosine = Adjacent/Hypotenuse</li>
                    <li>TOA: Tangent = Opposite/Adjacent</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Ano ang sine ratio?',
                        options: ['adjacent/hypotenuse', 'opposite/hypotenuse', 'opposite/adjacent', 'hypotenuse/opposite'],
                        correct: 1
                    },
                    {
                        question: 'Ano ang tangent ng 45°?',
                        options: ['0', '0.5', '1', '√3'],
                        correct: 2
                    }
                ]
            }
        ]
    },
    science: {
        name: 'Science',
        icon: '🔬',
        lessons: [
            {
                id: 1,
                title: 'Cell Biology',
                content: `<h3>The Cell - Basic Unit of Life</h3>
                <p>Ang cell ay ang smallest unit of life. Lahat ng living organisms ay composed ng cells.</p>
                <h4>Types of Cells:</h4>
                <ul>
                    <li><strong>Prokaryotic:</strong> Walang nucleus (bacteria)</li>
                    <li><strong>Eukaryotic:</strong> May nucleus (animals, plants)</li>
                </ul>
                <h4>Cell Organelles:</h4>
                <ul>
                    <li><strong>Nucleus:</strong> Control center, contains DNA</li>
                    <li><strong>Mitochondria:</strong> Powerhouse, produces energy</li>
                    <li><strong>Ribosomes:</strong> Protein synthesis</li>
                    <li><strong>Cell Membrane:</strong> Controls what enters/exits</li>
                    <li><strong>Cytoplasm:</strong> Jelly-like substance inside cell</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Ano ang control center ng cell?',
                        options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Cytoplasm'],
                        correct: 1
                    },
                    {
                        question: 'Ano ang tinatawag na powerhouse ng cell?',
                        options: ['Nucleus', 'Cell membrane', 'Mitochondria', 'Chloroplast'],
                        correct: 2
                    },
                    {
                        question: 'Anong type ng cell ang walang nucleus?',
                        options: ['Eukaryotic', 'Prokaryotic', 'Animal cell', 'Plant cell'],
                        correct: 1
                    }
                ]
            },
            {
                id: 2,
                title: 'Chemistry Basics',
                content: `<h3>Introduction to Chemistry</h3>
                <p>Chemistry ay nag-aaral ng matter at ang changes na nangyayari dito.</p>
                <h4>States of Matter:</h4>
                <ul>
                    <li><strong>Solid:</strong> Fixed shape and volume</li>
                    <li><strong>Liquid:</strong> Fixed volume, takes shape of container</li>
                    <li><strong>Gas:</strong> No fixed shape or volume</li>
                </ul>
                <h4>Chemical Reactions:</h4>
                <p>Nangyayari kapag substances ay nag-interact at bumubuo ng new substances.</p>
                <ul>
                    <li><strong>Reactants:</strong> Starting materials</li>
                    <li><strong>Products:</strong> Resulting substances</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Aling state of matter ang may fixed shape at volume?',
                        options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
                        correct: 0
                    },
                    {
                        question: 'Ano ang tawag sa substances na nabubuo sa chemical reaction?',
                        options: ['Reactants', 'Products', 'Elements', 'Compounds'],
                        correct: 1
                    }
                ]
            },
            {
                id: 3,
                title: 'Physics - Motion',
                content: `<h3>Laws of Motion</h3>
                <p>Newton's Laws of Motion ay fundamental principles sa physics.</p>
                <h4>Newton's Three Laws:</h4>
                <ol>
                    <li><strong>First Law (Inertia):</strong> Object in motion stays in motion unless acted upon by force</li>
                    <li><strong>Second Law:</strong> F = ma (Force = mass × acceleration)</li>
                    <li><strong>Third Law:</strong> For every action, there's an equal and opposite reaction</li>
                </ol>
                <h4>Key Concepts:</h4>
                <ul>
                    <li><strong>Velocity:</strong> Speed with direction</li>
                    <li><strong>Acceleration:</strong> Change in velocity over time</li>
                    <li><strong>Force:</strong> Push or pull on an object</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Ano ang formula para sa force?',
                        options: ['F = m/a', 'F = ma', 'F = a/m', 'F = m + a'],
                        correct: 1
                    },
                    {
                        question: 'Aling law ang nagsasabing may equal and opposite reaction?',
                        options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravity'],
                        correct: 2
                    }
                ]
            }
        ]
    },
    english: {
        name: 'English',
        icon: '📖',
        lessons: [
            {
                id: 1,
                title: 'Parts of Speech',
                content: `<h3>Understanding Parts of Speech</h3>
                <p>Parts of speech are the building blocks of sentences.</p>
                <h4>The Eight Parts of Speech:</h4>
                <ul>
                    <li><strong>Noun:</strong> Person, place, thing, or idea (dog, Manila, happiness)</li>
                    <li><strong>Pronoun:</strong> Replaces a noun (he, she, it, they)</li>
                    <li><strong>Verb:</strong> Action or state of being (run, is, seem)</li>
                    <li><strong>Adjective:</strong> Describes a noun (beautiful, big, red)</li>
                    <li><strong>Adverb:</strong> Describes a verb, adjective, or other adverb (quickly, very, well)</li>
                    <li><strong>Preposition:</strong> Shows relationship (in, on, at, by)</li>
                    <li><strong>Conjunction:</strong> Connects words or clauses (and, but, or)</li>
                    <li><strong>Interjection:</strong> Expresses emotion (wow!, ouch!, hey!)</li>
                </ul>`,
                quiz: [
                    {
                        question: 'What part of speech is the word "quickly"?',
                        options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
                        correct: 3
                    },
                    {
                        question: 'Which word is a pronoun?',
                        options: ['Happy', 'They', 'Run', 'Beautiful'],
                        correct: 1
                    },
                    {
                        question: 'What part of speech connects words or phrases?',
                        options: ['Noun', 'Conjunction', 'Verb', 'Adverb'],
                        correct: 1
                    }
                ]
            },
            {
                id: 2,
                title: 'Sentence Structure',
                content: `<h3>Building Sentences</h3>
                <p>A sentence is a group of words that expresses a complete thought.</p>
                <h4>Types of Sentences:</h4>
                <ul>
                    <li><strong>Declarative:</strong> Makes a statement (The sky is blue.)</li>
                    <li><strong>Interrogative:</strong> Asks a question (Is it raining?)</li>
                    <li><strong>Imperative:</strong> Gives a command (Close the door.)</li>
                    <li><strong>Exclamatory:</strong> Shows strong emotion (What a beautiful day!)</li>
                </ul>
                <h4>Sentence Parts:</h4>
                <ul>
                    <li><strong>Subject:</strong> Who or what the sentence is about</li>
                    <li><strong>Predicate:</strong> What the subject does or is</li>
                </ul>`,
                quiz: [
                    {
                        question: 'What type of sentence is "How are you?"',
                        options: ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'],
                        correct: 1
                    },
                    {
                        question: 'What is the subject in "The cat sleeps"?',
                        options: ['The', 'cat', 'sleeps', 'The cat'],
                        correct: 1
                    }
                ]
            },
            {
                id: 3,
                title: 'Literary Devices',
                content: `<h3>Understanding Literary Devices</h3>
                <p>Literary devices are techniques writers use to create special effects.</p>
                <h4>Common Literary Devices:</h4>
                <ul>
                    <li><strong>Simile:</strong> Comparison using "like" or "as" (as brave as a lion)</li>
                    <li><strong>Metaphor:</strong> Direct comparison (time is money)</li>
                    <li><strong>Personification:</strong> Giving human qualities to non-human things</li>
                    <li><strong>Alliteration:</strong> Repetition of consonant sounds (Peter Piper picked)</li>
                    <li><strong>Hyperbole:</strong> Exaggeration (I'm so hungry I could eat a horse)</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Which is an example of a simile?',
                        options: ['Time is money', 'As fast as lightning', 'The wind whispered', 'Peter Piper'],
                        correct: 1
                    },
                    {
                        question: 'What is personification?',
                        options: ['Comparing using like/as', 'Giving human qualities to things', 'Exaggeration', 'Repeated sounds'],
                        correct: 1
                    }
                ]
            }
        ]
    },
    filipino: {
        name: 'Filipino',
        icon: '🇵🇭',
        lessons: [
            {
                id: 1,
                title: 'Bahagi ng Pananalita',
                content: `<h3>Ang Walong Bahagi ng Pananalita</h3>
                <p>Ang bahagi ng pananalita ay mga uri ng salita na bumubuo ng pangungusap.</p>
                <h4>Ang Walong Bahagi:</h4>
                <ul>
                    <li><strong>Pangngalan:</strong> Tao, lugar, bagay, o ideya (estudyante, Pilipinas, aklat)</li>
                    <li><strong>Panghalip:</strong> Humahalili sa pangngalan (siya, ako, kami)</li>
                    <li><strong>Pandiwa:</strong> Kilos o galaw (tumakbo, kumain, maglaro)</li>
                    <li><strong>Pang-uri:</strong> Naglalarawan sa pangngalan (maganda, malaki, mabait)</li>
                    <li><strong>Pang-abay:</strong> Naglalarawan sa pandiwa (mabilis, mahinay)</li>
                    <li><strong>Pang-ukol:</strong> Nagpapakita ng relasyon (sa, ng, para sa)</li>
                    <li><strong>Pangatnig:</strong> Nag-uugnay ng salita (at, ngunit, o)</li>
                    <li><strong>Pandamdam:</strong> Damdamin (Wow!, Aray!, Hala!)</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Anong bahagi ng pananalita ang "tumakbo"?',
                        options: ['Pangngalan', 'Pandiwa', 'Pang-uri', 'Pang-abay'],
                        correct: 1
                    },
                    {
                        question: 'Ano ang nag-uugnay ng mga salita?',
                        options: ['Panghalip', 'Pangatnig', 'Pang-ukol', 'Pandamdam'],
                        correct: 1
                    },
                    {
                        question: 'Anong bahagi ang "maganda"?',
                        options: ['Pangngalan', 'Pandiwa', 'Pang-uri', 'Pang-abay'],
                        correct: 2
                    }
                ]
            },
            {
                id: 2,
                title: 'Pokus ng Pandiwa',
                content: `<h3>Ang Pokus ng Pandiwa</h3>
                <p>Ang pokus ay nagsasaad kung ano ang binibigyang-diin sa pangungusap.</p>
                <h4>Uri ng Pokus:</h4>
                <ul>
                    <li><strong>Pokus sa Tagaganap:</strong> Ang gumagawa ng kilos ang diin</li>
                    <li><strong>Pokus sa Layon:</strong> Ang tumatanggap ng kilos ang diin</li>
                    <li><strong>Pokus sa Gamit:</strong> Ang kagamitan ang diin</li>
                    <li><strong>Pokus sa Sanhi:</strong> Ang dahilan ang diin</li>
                    <li><strong>Pokus sa Direksyon:</strong> Ang patutunguhan ang diin</li>
                </ul>
                <h4>Mga Halimbawa:</h4>
                <ul>
                    <li>Pokus sa Tagaganap: <em>Bumili ang babae ng prutas.</em></li>
                    <li>Pokus sa Layon: <em>Binili ng babae ang prutas.</em></li>
                </ul>`,
                quiz: [
                    {
                        question: 'Anong pokus ang: "Sumulat ang estudyante ng liham"?',
                        options: ['Tagaganap', 'Layon', 'Gamit', 'Sanhi'],
                        correct: 0
                    },
                    {
                        question: 'Sa "Isinulat ng estudyante ang liham", ano ang pokus?',
                        options: ['Tagaganap', 'Layon', 'Gamit', 'Direksyon'],
                        correct: 1
                    }
                ]
            },
            {
                id: 3,
                title: 'Panitikan - Tula',
                content: `<h3>Ang Tula sa Panitikang Filipino</h3>
                <p>Ang tula ay isang anyo ng panitikan na gumagamit ng talinghaga at indayog.</p>
                <h4>Elemento ng Tula:</h4>
                <ul>
                    <li><strong>Sukat:</strong> Bilang ng pantig sa bawat taludtod</li>
                    <li><strong>Tugma:</strong> Pagkakatugma ng huling pantig</li>
                    <li><strong>Talinghaga:</strong> Paggamit ng wika na may malalim na kahulugan</li>
                    <li><strong>Imahen:</strong> Larawan na nabubuo sa isip</li>
                </ul>
                <h4>Uri ng Tula:</h4>
                <ul>
                    <li><strong>Tanaga:</strong> 4 na taludtod, 7 pantig bawat isa</li>
                    <li><strong>Haiku:</strong> 3 taludtod (5-7-5 syllables)</li>
                    <li><strong>Soneto:</strong> 14 na taludtod</li>
                </ul>`,
                quiz: [
                    {
                        question: 'Ilang taludtod ang tanaga?',
                        options: ['2', '3', '4', '5'],
                        correct: 2
                    },
                    {
                        question: 'Ano ang tawag sa bilang ng pantig sa taludtod?',
                        options: ['Tugma', 'Sukat', 'Talinghaga', 'Imahen'],
                        correct: 1
                    }
                ]
            }
        ]
    }
};

// Flashcards database
const flashcards = {
    math: [
        { term: 'Variable', definition: 'A symbol (usually a letter) that represents an unknown value' },
        { term: 'Equation', definition: 'A mathematical statement that two expressions are equal' },
        { term: 'Coefficient', definition: 'A number multiplied by a variable' },
        { term: 'Perimeter', definition: 'The distance around a shape' },
        { term: 'Area', definition: 'The space inside a shape' }
    ],
    science: [
        { term: 'Cell', definition: 'The basic unit of life' },
        { term: 'Photosynthesis', definition: 'Process by which plants make food using sunlight' },
        { term: 'Atom', definition: 'The smallest unit of matter' },
        { term: 'Molecule', definition: 'Two or more atoms bonded together' },
        { term: 'Force', definition: 'A push or pull on an object' }
    ],
    english: [
        { term: 'Noun', definition: 'A person, place, thing, or idea' },
        { term: 'Verb', definition: 'An action or state of being word' },
        { term: 'Adjective', definition: 'A word that describes a noun' },
        { term: 'Simile', definition: 'A comparison using "like" or "as"' },
        { term: 'Metaphor', definition: 'A direct comparison without using "like" or "as"' }
    ],
    filipino: [
        { term: 'Pangngalan', definition: 'Bahagi ng pananalitang tumutukoy sa tao, lugar, bagay, o ideya' },
        { term: 'Pandiwa', definition: 'Bahagi ng pananalitang nagsasaad ng kilos o galaw' },
        { term: 'Pang-uri', definition: 'Bahagi ng pananalitang naglalarawan sa pangngalan' },
        { term: 'Tula', definition: 'Anyo ng panitikan na may sukat at tugma' },
        { term: 'Talinghaga', definition: 'Paggamit ng salita na may malalim na kahulugan' }
    ]
};