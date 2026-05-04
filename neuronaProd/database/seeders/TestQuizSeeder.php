<?php
// database/seeders/TestQuizSeeder.php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TestQuizSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'jean@test.com')->first();
        if (!$user) {
            $this->command->error('❌ User jean@test.com introuvable');
            return;
        }

        $sportCat    = Category::where('slug', 'sport')->first();
        $footballSub = Category::where('slug', 'football')->first();

        if (!$sportCat || !$footballSub) {
            $this->command->error('❌ Catégories Sport/Football introuvables');
            return;
        }

        DB::beginTransaction();
        try {
            // =====================================================
            // QUIZ 1 : Quiz Football complet (publié, public)
            // =====================================================
            $quiz1 = Quiz::create([
                'title'          => 'Quiz Football - Les Bases',
                'description'    => 'Testez vos connaissances sur le football !',
                'user_id'        => $user->id,
                'category_id'    => $sportCat->id,
                'subcategory_id' => $footballSub->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'published',
                'difficulty'     => 'mixed',
                'game_mode'      => 'all',
                'is_public'      => true,
            ]);

            $this->createFootballQuestions($quiz1);
            $this->command->info("✅ Quiz 1 créé : {$quiz1->quiz_id}");

            // =====================================================
            // QUIZ 2 : Quiz Culture Générale (publié, public)
            // =====================================================
            $cultureCat = Category::where('slug', 'culture-generale')->first();

            $quiz2 = Quiz::create([
                'title'          => 'Quiz Culture Générale',
                'description'    => 'Un peu de tout pour tester vos connaissances !',
                'user_id'        => $user->id,
                'category_id'    => $cultureCat?->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'published',
                'difficulty'     => 'mixed',
                'game_mode'      => 'all',
                'is_public'      => true,
            ]);

            $this->createCultureQuestions($quiz2);
            $this->command->info("✅ Quiz 2 créé : {$quiz2->quiz_id}");

            // =====================================================
            // QUIZ 3 : Quiz brouillon (draft, privé)
            // =====================================================
            $user2 = User::where('email', 'marie@test.com')->first();

            $quiz3 = Quiz::create([
                'title'          => 'Quiz Sciences (brouillon)',
                'description'    => 'Quiz en cours de création',
                'user_id'        => $user2->id,
                'category_id'    => Category::where('slug', 'sciences')->first()?->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'draft',
                'difficulty'     => 'hard',
                'game_mode'      => '2_players',
                'is_public'      => false,
            ]);

            // Ajouter seulement quelques questions (incomplet)
            $this->createPartialQuestions($quiz3);
            $this->command->info("✅ Quiz 3 brouillon créé : {$quiz3->quiz_id}");

            DB::commit();

            $this->command->newLine();
            $this->command->info('📋 QUIZ IDS POUR TESTER :');
            $this->command->table(
                ['Quiz', 'ID', 'Status', 'Questions'],
                [
                    [$quiz1->title, $quiz1->quiz_id, 'published',
                     $quiz1->questions()->count()],
                    [$quiz2->title, $quiz2->quiz_id, 'published',
                     $quiz2->questions()->count()],
                    [$quiz3->title, $quiz3->quiz_id, 'draft',
                     $quiz3->questions()->count()],
                ]
            );

        } catch (\Exception $e) {
            DB::rollBack();
            $this->command->error('❌ Erreur : ' . $e->getMessage());
        }
    }

    // =========================================================
    // CRÉER LES QUESTIONS FOOTBALL (28 questions - 4 rounds)
    // =========================================================
    private function createFootballQuestions(Quiz $quiz): void
    {
        $questions = [
            // ================== ROUND 1 : La Sélection (9 questions) ==================
            [1, 1, "Combien de joueurs composent une équipe de football sur le terrain ?",
             "easy", 15, "Chaque équipe aligne 11 joueurs.",
             ["A" => ["10", false], "B" => ["11", true], "C" => ["12", false], "D" => ["9", false]]],

            [1, 2, "Quelle est la durée réglementaire d'un match de football ?",
             "easy", 15, "Un match dure 90 minutes (2x45 min).",
             ["A" => ["80 minutes", false], "B" => ["90 minutes", true], "C" => ["100 minutes", false], "D" => ["120 minutes", false]]],

            [1, 3, "Quel pays a remporté la Coupe du Monde 2022 ?",
             "easy", 15, "L'Argentine a battu la France en finale.",
             ["A" => ["France", false], "B" => ["Brésil", false], "C" => ["Argentine", true], "D" => ["Croatie", false]]],

            [1, 4, "Quel joueur est surnommé 'La Pulga' ?",
             "medium", 15, "Lionel Messi est surnommé La Pulga (la puce).",
             ["A" => ["Ronaldo", false], "B" => ["Neymar", false], "C" => ["Mbappé", false], "D" => ["Messi", true]]],

            [1, 5, "Combien de remplacements sont autorisés en match officiel FIFA ?",
             "medium", 15, "La FIFA autorise 5 remplacements depuis 2020.",
             ["A" => ["3", false], "B" => ["4", false], "C" => ["5", true], "D" => ["6", false]]],

            [1, 6, "Quel club a remporté le plus de Ligues des Champions ?",
             "medium", 15, "Le Real Madrid a remporté 15 Ligues des Champions.",
             ["A" => ["Barcelona", false], "B" => ["Real Madrid", true], "C" => ["AC Milan", false], "D" => ["Liverpool", false]]],

            [1, 7, "En quelle année le premier Mondial de football a-t-il eu lieu ?",
             "medium", 15, "La première Coupe du Monde s'est tenue en Uruguay en 1930.",
             ["A" => ["1928", false], "B" => ["1930", true], "C" => ["1934", false], "D" => ["1950", false]]],

            [1, 8, "Quel est le nom du stade du FC Barcelone ?",
             "easy", 15, "Le Camp Nou est le stade du FC Barcelone.",
             ["A" => ["Santiago Bernabéu", false], "B" => ["Camp Nou", true], "C" => ["San Siro", false], "D" => ["Anfield", false]]],

            [1, 9, "Quel pays a gagné le plus de Coupes du Monde ?",
             "easy", 15, "Le Brésil a remporté 5 Coupes du Monde.",
             ["A" => ["Allemagne", false], "B" => ["Italie", false], "C" => ["Brésil", true], "D" => ["Argentine", false]]],

            // ================== ROUND 2 : Face à Face Rapide (8 questions) ==================
            [2, 1, "Qui est le meilleur buteur de l'histoire de la Ligue des Champions ?",
             "medium", 8, "Cristiano Ronaldo détient le record.",
             ["A" => ["Messi", false], "B" => ["Ronaldo", true], "C" => ["Lewandowski", false], "D" => ["Benzema", false]]],

            [2, 2, "Quelle équipe a remporté l'Euro 2020 ?",
             "easy", 8, "L'Italie a gagné l'Euro 2020 face à l'Angleterre.",
             ["A" => ["Angleterre", false], "B" => ["Espagne", false], "C" => ["Italie", true], "D" => ["France", false]]],

            [2, 3, "Combien de cartons jaunes entraînent une exclusion ?",
             "easy", 8, "Deux cartons jaunes = un carton rouge.",
             ["A" => ["1", false], "B" => ["2", true], "C" => ["3", false], "D" => ["4", false]]],

            [2, 4, "Quel gardien a remporté le Ballon d'Or en 1963 ?",
             "hard", 8, "Lev Yachine est le seul gardien à avoir gagné le Ballon d'Or.",
             ["A" => ["Gordon Banks", false], "B" => ["Lev Yachine", true], "C" => ["Dino Zoff", false], "D" => ["Peter Shilton", false]]],

            [2, 5, "Quel pays organise la Coupe du Monde 2026 ?",
             "medium", 8, "La Coupe du Monde 2026 sera organisée par les USA, Canada et Mexique.",
             ["A" => ["USA/Canada/Mexique", true], "B" => ["Australie", false], "C" => ["Japon/Corée", false], "D" => ["Angleterre", false]]],

            [2, 6, "Quel joueur détient le record de buts en sélection nationale ?",
             "hard", 8, "Cristiano Ronaldo avec le Portugal.",
             ["A" => ["Ali Daei", false], "B" => ["Ronaldo", true], "C" => ["Messi", false], "D" => ["Pelé", false]]],

            [2, 7, "Quelle est la dimension standard d'un but de football ?",
             "medium", 8, "Un but mesure 7,32m x 2,44m.",
             ["A" => ["7,32m x 2,44m", true], "B" => ["8m x 2,5m", false], "C" => ["7m x 2m", false], "D" => ["6,5m x 2,44m", false]]],

            [2, 8, "Quel club est surnommé 'Les Reds' ?",
             "easy", 8, "Liverpool FC est surnommé Les Reds.",
             ["A" => ["Manchester United", false], "B" => ["Arsenal", false], "C" => ["Liverpool", true], "D" => ["Bayern Munich", false]]],

            // ================== ROUND 3 : Le Défi (6 questions) ==================
            [3, 1, "En quelle année Zinédine Zidane a-t-il donné son coup de tête en finale ?",
             "medium", 12, "Le coup de tête de Zidane a eu lieu en finale 2006.",
             ["A" => ["2002", false], "B" => ["2006", true], "C" => ["2010", false], "D" => ["1998", false]]],

            [3, 2, "Quel est le record de buts de Pelé en carrière professionnelle ?",
             "hard", 12, "Pelé a marqué 1281 buts (matchs officiels et non officiels).",
             ["A" => ["1000", false], "B" => ["1100", false], "C" => ["1281", true], "D" => ["900", false]]],

            [3, 3, "Quel pays a accueilli la première Coupe du Monde féminine ?",
             "hard", 12, "La Chine a accueilli la première Coupe du Monde féminine en 1991.",
             ["A" => ["USA", false], "B" => ["Chine", true], "C" => ["Suède", false], "D" => ["Japon", false]]],

            [3, 4, "Combien de fois l'Allemagne a-t-elle remporté la Coupe du Monde ?",
             "medium", 12, "L'Allemagne a gagné 4 Coupes du Monde.",
             ["A" => ["3", false], "B" => ["4", true], "C" => ["5", false], "D" => ["2", false]]],

            [3, 5, "Quel est le plus grand stade de football au monde ?",
             "hard", 12, "Le Rungrado May Day en Corée du Nord (114 000 places).",
             ["A" => ["Camp Nou", false], "B" => ["Maracanã", false], "C" => ["Rungrado May Day", true], "D" => ["Wembley", false]]],

            [3, 6, "Quel entraîneur a remporté 3 Ligues des Champions consécutives ?",
             "hard", 12, "Zinédine Zidane avec le Real Madrid (2016-2018).",
             ["A" => ["Guardiola", false], "B" => ["Ancelotti", false], "C" => ["Zidane", true], "D" => ["Ferguson", false]]],

            // ================== ROUND 4 : La Finale Ultime (5 questions) ==================
            [4, 1, "Quel joueur a marqué le but 'Main de Dieu' en 1986 ?",
             "hard", 15, "Diego Maradona contre l'Angleterre en quart de finale.",
             ["A" => ["Pelé", false], "B" => ["Maradona", true], "C" => ["Zidane", false], "D" => ["Ronaldo", false]]],

            [4, 2, "En quelle année le VAR a-t-il été utilisé pour la première fois en Coupe du Monde ?",
             "hard", 15, "Le VAR a été introduit lors de la Coupe du Monde 2018 en Russie.",
             ["A" => ["2014", false], "B" => ["2018", true], "C" => ["2022", false], "D" => ["2010", false]]],

            [4, 3, "Quel club a réalisé le 'Triplé' européen le premier ?",
             "hard", 15, "Le Celtic Glasgow en 1967.",
             ["A" => ["Real Madrid", false], "B" => ["Ajax", false], "C" => ["Celtic Glasgow", true], "D" => ["Inter Milan", false]]],

            [4, 4, "Combien de Ballons d'Or Lionel Messi a-t-il remportés ?",
             "medium", 15, "Messi a remporté 8 Ballons d'Or.",
             ["A" => ["6", false], "B" => ["7", false], "C" => ["8", true], "D" => ["5", false]]],

            [4, 5, "Quel pays détient le record de participations en Coupe du Monde ?",
             "hard", 15, "Le Brésil a participé à toutes les éditions.",
             ["A" => ["Allemagne", false], "B" => ["Argentine", false], "C" => ["Italie", false], "D" => ["Brésil", true]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // CRÉER LES QUESTIONS CULTURE GÉNÉRALE (28 questions)
    // =========================================================
    private function createCultureQuestions(Quiz $quiz): void
    {
        $questions = [
            // ROUND 1 (9)
            [1, 1, "Quelle est la capitale de l'Australie ?",
             "easy", 15, "Canberra est la capitale, pas Sydney.",
             ["A" => ["Sydney", false], "B" => ["Melbourne", false], "C" => ["Canberra", true], "D" => ["Brisbane", false]]],

            [1, 2, "Combien y a-t-il de continents ?",
             "easy", 15, "Il y a 7 continents.",
             ["A" => ["5", false], "B" => ["6", false], "C" => ["7", true], "D" => ["8", false]]],

            [1, 3, "Qui a peint La Joconde ?",
             "easy", 15, "Léonard de Vinci a peint La Joconde.",
             ["A" => ["Michel-Ange", false], "B" => ["Léonard de Vinci", true], "C" => ["Raphaël", false], "D" => ["Botticelli", false]]],

            [1, 4, "Quel est le plus grand océan du monde ?",
             "easy", 15, "L'océan Pacifique est le plus grand.",
             ["A" => ["Atlantique", false], "B" => ["Indien", false], "C" => ["Pacifique", true], "D" => ["Arctique", false]]],

            [1, 5, "En quelle année l'homme a-t-il marché sur la Lune ?",
             "easy", 15, "Neil Armstrong en 1969.",
             ["A" => ["1965", false], "B" => ["1969", true], "C" => ["1972", false], "D" => ["1968", false]]],

            [1, 6, "Quel est l'élément chimique symbolisé par O ?",
             "easy", 15, "O est le symbole de l'oxygène.",
             ["A" => ["Or", false], "B" => ["Osmium", false], "C" => ["Oxygène", true], "D" => ["Oganesson", false]]],

            [1, 7, "Combien de côtés a un hexagone ?",
             "easy", 15, "Un hexagone a 6 côtés.",
             ["A" => ["5", false], "B" => ["6", true], "C" => ["7", false], "D" => ["8", false]]],

            [1, 8, "Quel est le plus long fleuve du monde ?",
             "medium", 15, "Le Nil avec environ 6 650 km.",
             ["A" => ["Amazone", false], "B" => ["Nil", true], "C" => ["Mississippi", false], "D" => ["Yangtsé", false]]],

            [1, 9, "Qui a écrit 'Les Misérables' ?",
             "easy", 15, "Victor Hugo a écrit Les Misérables.",
             ["A" => ["Zola", false], "B" => ["Hugo", true], "C" => ["Balzac", false], "D" => ["Flaubert", false]]],

            // ROUND 2 (8)
            [2, 1, "Quelle planète est la plus proche du Soleil ?",
             "easy", 8, "Mercure est la plus proche du Soleil.",
             ["A" => ["Vénus", false], "B" => ["Mercure", true], "C" => ["Mars", false], "D" => ["Terre", false]]],

            [2, 2, "Quel gaz les plantes absorbent-elles ?",
             "easy", 8, "Les plantes absorbent le CO2.",
             ["A" => ["Oxygène", false], "B" => ["Azote", false], "C" => ["CO2", true], "D" => ["Hydrogène", false]]],

            [2, 3, "Combien y a-t-il d'os dans le corps humain adulte ?",
             "medium", 8, "Le corps adulte a 206 os.",
             ["A" => ["186", false], "B" => ["206", true], "C" => ["226", false], "D" => ["256", false]]],

            [2, 4, "Quel pays a la plus grande superficie ?",
             "easy", 8, "La Russie avec 17,1 millions de km².",
             ["A" => ["Canada", false], "B" => ["Chine", false], "C" => ["USA", false], "D" => ["Russie", true]]],

            [2, 5, "Qui a inventé l'ampoule électrique ?",
             "medium", 8, "Thomas Edison a breveté l'ampoule.",
             ["A" => ["Tesla", false], "B" => ["Edison", true], "C" => ["Bell", false], "D" => ["Watt", false]]],

            [2, 6, "Quelle est la monnaie du Japon ?",
             "easy", 8, "Le Yen est la monnaie japonaise.",
             ["A" => ["Won", false], "B" => ["Yuan", false], "C" => ["Yen", true], "D" => ["Ringgit", false]]],

            [2, 7, "Quel est le plus petit pays du monde ?",
             "medium", 8, "Le Vatican avec 0,44 km².",
             ["A" => ["Monaco", false], "B" => ["Vatican", true], "C" => ["Nauru", false], "D" => ["Malte", false]]],

            [2, 8, "En quelle année a débuté la Seconde Guerre mondiale ?",
             "easy", 8, "La Seconde Guerre mondiale a débuté en 1939.",
             ["A" => ["1937", false], "B" => ["1938", false], "C" => ["1939", true], "D" => ["1940", false]]],

            // ROUND 3 (6)
            [3, 1, "Quel scientifique a formulé la théorie de la relativité ?",
             "medium", 12, "Albert Einstein en 1905 et 1915.",
             ["A" => ["Newton", false], "B" => ["Einstein", true], "C" => ["Hawking", false], "D" => ["Bohr", false]]],

            [3, 2, "Combien de symphonies Beethoven a-t-il composées ?",
             "hard", 12, "Beethoven a composé 9 symphonies.",
             ["A" => ["7", false], "B" => ["8", false], "C" => ["9", true], "D" => ["10", false]]],

            [3, 3, "Quel est le point le plus profond des océans ?",
             "hard", 12, "La fosse des Mariannes à 10 994 m.",
             ["A" => ["Fosse de Porto Rico", false], "B" => ["Fosse des Mariannes", true], "C" => ["Fosse de Java", false], "D" => ["Fosse des Tonga", false]]],

            [3, 4, "Qui a fondé Microsoft ?",
             "medium", 12, "Bill Gates et Paul Allen en 1975.",
             ["A" => ["Steve Jobs", false], "B" => ["Bill Gates", true], "C" => ["Jeff Bezos", false], "D" => ["Mark Zuckerberg", false]]],

            [3, 5, "Quel animal possède le plus long cou ?",
             "easy", 12, "La girafe possède le plus long cou.",
             ["A" => ["Autruche", false], "B" => ["Girafe", true], "C" => ["Chameau", false], "D" => ["Cygne", false]]],

            [3, 6, "Combien de dents un adulte a-t-il normalement ?",
             "medium", 12, "Un adulte a 32 dents.",
             ["A" => ["28", false], "B" => ["30", false], "C" => ["32", true], "D" => ["34", false]]],

            // ROUND 4 (5)
            [4, 1, "Quelle est la vitesse de la lumière ?",
             "hard", 15, "Environ 300 000 km/s.",
             ["A" => ["150 000 km/s", false], "B" => ["300 000 km/s", true], "C" => ["450 000 km/s", false], "D" => ["600 000 km/s", false]]],

            [4, 2, "Quel est le plus ancien empire de l'histoire ?",
             "hard", 15, "L'Empire d'Akkad fondé par Sargon vers 2334 av. J.-C.",
             ["A" => ["Empire romain", false], "B" => ["Empire d'Akkad", true], "C" => ["Empire égyptien", false], "D" => ["Empire perse", false]]],

            [4, 3, "Combien de faces a un icosaèdre ?",
             "hard", 15, "Un icosaèdre a 20 faces triangulaires.",
             ["A" => ["12", false], "B" => ["16", false], "C" => ["20", true], "D" => ["24", false]]],

            [4, 4, "Quel est le nom du premier satellite artificiel ?",
             "hard", 15, "Spoutnik 1 lancé par l'URSS en 1957.",
             ["A" => ["Explorer 1", false], "B" => ["Vostok 1", false], "C" => ["Spoutnik 1", true], "D" => ["Apollo 1", false]]],

            [4, 5, "Qui a découvert la pénicilline ?",
             "medium", 15, "Alexander Fleming en 1928.",
             ["A" => ["Pasteur", false], "B" => ["Fleming", true], "C" => ["Koch", false], "D" => ["Jenner", false]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // CRÉER QUELQUES QUESTIONS (quiz incomplet - brouillon)
    // =========================================================
    private function createPartialQuestions(Quiz $quiz): void
    {
        $questions = [
            [1, 1, "Quel est le symbole chimique de l'eau ?",
             "easy", 15, "H2O",
             ["A" => ["HO2", false], "B" => ["H2O", true], "C" => ["H3O", false], "D" => ["OH", false]]],

            [1, 2, "Combien de protons a l'hydrogène ?",
             "easy", 15, "L'hydrogène a 1 proton.",
             ["A" => ["0", false], "B" => ["1", true], "C" => ["2", false], "D" => ["3", false]]],

            [1, 3, "Quelle est la formule de l'énergie selon Einstein ?",
             "medium", 15, "E = mc²",
             ["A" => ["E = mv²", false], "B" => ["E = mc²", true], "C" => ["E = mc", false], "D" => ["E = m²c", false]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // INSÉRER LES QUESTIONS ET RÉPONSES
    // =========================================================
    private function insertQuestions(Quiz $quiz, array $questions): void
    {
        foreach ($questions as $qData) {
            [$round, $order, $text, $difficulty, $timer, $explanation, $answers] = $qData;

            $question = Question::create([
                'quiz_id'        => $quiz->id,
                'round_number'   => $round,
                'question_order' => $order,
                'question_text'  => $text,
                'media_type'     => 'none',
                'media_url'      => null,
                'difficulty'     => $difficulty,
                'timer_seconds'  => $timer,
                'explanation'    => $explanation,
            ]);

            foreach ($answers as $letter => $answerData) {
                [$answerText, $isCorrect] = $answerData;

                Answer::create([
                    'question_id' => $question->id,
                    'letter'      => $letter,
                    'answer_text' => $answerText,
                    'is_correct'  => $isCorrect,
                ]);
            }
        }
    }
}