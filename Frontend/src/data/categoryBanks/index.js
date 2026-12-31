import { makeOptions, difficultyFor, gcd, lcm } from '../companyBanks/helpers';

const SRC = 'Original Testora practice question prepared for college placement readiness.';

// Helper to build 20 distinct questions per topic from curated concepts + parameterized variants
function buildFromTemplates(categoryId, topicId, prefix, templates, typeOverride) {
  return templates.map((t, i) => {
    const { options, correctIndex } = makeOptions(t.ans, t.dist, i + prefix.length);
    return {
      id: `${prefix}-${i + 1}`,
      categoryId,
      topicId,
      difficulty: t.diff || difficultyFor(i),
      type: t.type || typeOverride || 'MCQ',
      question: t.q,
      code: t.code || undefined,
      options,
      correctIndex,
      explanation: t.exp,
      sourceReference: SRC,
      isPracticeOnly: true,
    };
  });
}

// =========================================================================
// 1. ENGLISH GRAMMAR & COMMUNICATION (5 topics × 20 = 100 unique questions)
// =========================================================================
const engVerbs = [
  ['Neither the mentor nor the students ___ ready for the demo.', 'are', ['is', 'was', 'has been'], 'Verb agrees with the nearer plural subject "students".'],
  ['Each of the applicants ___ a valid ID proof.', 'carries', ['carry', 'are carrying', 'were carrying'], '"Each" is singular and takes "carries".'],
  ['By next semester, Ravi ___ his capstone project.', 'will have finished', ['finishes', 'finished', 'was finishing'], 'Future perfect marks completion before a future time.'],
  ['She ___ in this software lab since 2023.', 'has worked', ['worked', 'works', 'is working'], 'Present perfect connects a past start to the present.'],
  ['The committee ___ divided in its final decision.', 'were', ['was', 'is', 'has'], 'Collective noun acting separately takes plural verb "were".'],
  ['If I ___ you, I would revise SQL joins first.', 'were', ['am', 'was', 'will be'], 'Second conditional uses subjunctive "were".'],
  ['Mathematics ___ my strongest aptitude subject.', 'is', ['are', 'were', 'have been'], 'Subject names ending in -s take a singular verb.'],
  ['They ___ the server before the traffic spike began.', 'had scaled', ['scale', 'have scaled', 'will scale'], 'Past perfect marks the earlier of two past events.'],
  ['Every developer and tester ___ invited to the review.', 'is', ['are', 'were', 'have been'], '"Every" keeps the compound subject singular.'],
  ['She insisted that he ___ the report before noon.', 'submit', ['submits', 'submitted', 'submitting'], 'Mandative subjunctive uses the base verb "submit".'],
  ['The news about the campus drive ___ encouraging.', 'is', ['are', 'were', 'have been'], '"News" is uncountable and singular.'],
  ['Hardly ___ the bell rung when students entered.', 'had', ['has', 'was', 'did'], 'Inversion after "hardly" takes past perfect auxiliary "had".'],
  ['One of the laptops ___ a faulty keyboard.', 'has', ['have', 'are', 'were'], 'The subject is "One", which is singular.'],
  ['He enjoys ___ algorithmic puzzles every morning.', 'solving', ['solve', 'to solve', 'solved'], '"Enjoy" is always followed by a gerund.'],
  ['We look forward to ___ your prototype tomorrow.', 'seeing', ['see', 'seen', 'saw'], '"Look forward to" takes a gerund (-ing).'],
  ['The teacher made the class ___ the theorem twice.', 'rewrite', ['to rewrite', 'rewriting', 'rewrote'], 'Causative "make" uses the bare infinitive.'],
  ['Not only the UI but also the API ___ tested.', 'was', ['were', 'are', 'have been'], 'Verb agrees with nearer singular subject "API".'],
  ['Ten kilometers ___ a short distance by metro.', 'is', ['are', 'were', 'have'], 'A single measured distance takes a singular verb.'],
  ['While I ___ code, the power went out.', 'was debugging', ['debugged', 'have debugged', 'debug'], 'Ongoing background action uses past continuous.'],
  ['She ___ the interview before she got the internship email.', 'had attended', ['attends', 'attended', 'will attend'], 'Earlier past action uses past perfect.'],
].map(([q, ans, dist, exp]) => ({ q: `Choose the correct verb form: "${q}"`, ans, dist, exp }));

const engNouns = [
  ['Please share your ___ with the placement cell.', 'feedback', ['feedbacks', 'a feedback', 'feedbacking'], '"Feedback" is uncountable and has no plural form.'],
  ['The ___ in the conference room is brand new.', 'furniture', ['furnitures', 'a furniture', 'furnituring'], '"Furniture" is an uncountable noun.'],
  ['Neither of the two brothers brought ___ notebook.', 'his', ['their', 'ours', 'them'], '"Neither" is singular, taking "his".'],
  ['The team congratulated ___ on the smooth launch.', 'themselves', ['themself', 'it', 'himself'], 'Plural members acting together take "themselves".'],
  ['Between you and ___, this design looks cleaner.', 'me', ['I', 'myself', 'mine'], 'Prepositions take object pronouns ("me").'],
  ['Whose ___ are lying on the desk?', 'scissors', ['scissor', 'a scissor', 'scissoring'], '"Scissors" is always plural in form.'],
  ['The ___ gave helpful advice to the freshers.', 'alumni', ['alumnus is', 'alumna was', 'alumnis'], '"Alumni" is the plural form of alumnus.'],
  ['I bought three ___ of bread from the bakery.', 'loaves', ['breads', 'a bread', 'loaf'], 'Uncountable "bread" is counted with "loaves".'],
  ['The student ___ project won first prize is here.', 'whose', ['who', 'whom', 'which'], '"Whose" shows possession.'],
  ['This is the mentor ___ I emailed yesterday.', 'whom', ['whose', 'which', 'what'], '"Whom" functions as the object of "emailed".'],
  ['A pack of ___ crossed the quiet highway.', 'wolves', ['wolfs', 'wolfes', 'wolf'], 'Irregular plural of "wolf" is "wolves".'],
  ['Her ___ of data structures impressed the panel.', 'knowledge', ['knowledges', 'a knowledge', 'knowings'], '"Knowledge" is uncountable.'],
  ['Give the certificate to ___ finishes first.', 'whoever', ['whomever', 'whose', 'which'], '"Whoever" is the subject of "finishes".'],
  ['The ___ of the problem were clearly documented.', 'criteria', ['criterias', 'criterions', 'criterion is'], '"Criteria" is the plural of "criterion".'],
  ['He injured ___ while moving the desktop monitor.', 'himself', ['hisself', 'him', 'his'], 'Reflexive pronoun for "he" is "himself".'],
  ['All the ___ are parked near the auditorium.', 'bicycles', ['bicycle', 'bicycles is', 'bicycling'], '"All the" with countable nouns takes plural "bicycles".'],
  ['I prefer reading ___ own notes before exams.', 'my', ['mine', 'me', 'myself'], 'Possessive determiner before a noun is "my".'],
  ['The book on the table is ___.', 'hers', ['her', 'she', 'herself'], 'Independent possessive pronoun is "hers".'],
  ['These ___ require immediate debugging.', 'phenomena', ['phenomenas', 'phenomenons', 'phenomenon'], 'Plural of "phenomenon" is "phenomena".'],
  ['My luggage ___ already checked in at gate 4.', 'is', ['are', 'were', 'have'], '"Luggage" is uncountable and singular.'],
].map(([q, ans, dist, exp]) => ({ q: `Select the correct noun/pronoun: "${q}"`, ans, dist, exp }));

const engArticles = [
  ['He is ___ honest developer.', 'an', ['a', 'the', 'no article'], 'Silent "h" produces a vowel sound, so "an" is used.'],
  ['She studied at ___ university in Chennai.', 'a', ['an', 'the', 'no article'], '"University" starts with a /j/ consonant sound -> "a".'],
  ['We visited ___ Eiffel Tower during our trip.', 'the', ['a', 'an', 'no article'], 'Unique landmarks take the definite article "the".'],
  ['I will submit the assignment ___ Monday.', 'on', ['in', 'at', 'by'], 'Specific days take the preposition "on".'],
  ['The interview starts sharply ___ 10:00 AM.', 'at', ['on', 'in', 'to'], 'Exact clock times use "at".'],
  ['She was born ___ December.', 'in', ['on', 'at', 'during of'], 'Months take the preposition "in".'],
  ['He excels ___ solving dynamic programming tasks.', 'at', ['in of', 'on', 'with'], 'Standard collocation is "excel at".'],
  ['Please abstain ___ using phones inside the hall.', 'from', ['of', 'with', 'to'], '"Abstain" is always followed by "from".'],
  ['They congratulated me ___ my placement offer.', 'on', ['for', 'at', 'about'], 'Correct idiom is "congratulate someone on".'],
  ['She is senior ___ me by two years.', 'to', ['than', 'from', 'with'], 'Latin comparatives (senior, junior) take "to".'],
  ['I have been waiting ___ two hours.', 'for', ['since', 'from', 'at'], 'Duration of time uses "for".'],
  ['It has been raining ___ 6 AM.', 'since', ['for', 'from', 'by'], 'Starting point in time uses "since".'],
  ['He divided the prize money ___ the two winners.', 'between', ['among', 'across', 'over'], 'Use "between" for two entities.'],
  ['Distribute the handouts ___ all thirty students.', 'among', ['between', 'into', 'beside'], 'Use "among" for more than two entities.'],
  ['She jumped ___ the pool to retrieve the ball.', 'into', ['in', 'on', 'at'], 'Movement toward the inside uses "into".'],
  ['This algorithm is superior ___ the older one.', 'to', ['than', 'over', 'by'], '"Superior" takes "to", never "than".'],
  ['He apologized ___ arriving late to the call.', 'for', ['about', 'with', 'of'], 'Standard collocation is "apologize for".'],
  ['She is fond ___ reading system design blogs.', 'of', ['for', 'in', 'with'], '"Fond" is paired with "of".'],
  ['He is ___ European citizen visiting Bengaluru.', 'a', ['an', 'the', 'no article'], '"European" starts with /j/ consonant sound -> "a".'],
  ['___ Ganga flows through northern India.', 'The', ['A', 'An', 'No article'], 'Names of major rivers take "the".'],
].map(([q, ans, dist, exp]) => ({ q: `Choose the right article/preposition: "${q}"`, ans, dist, exp }));

const engVoice = [
  ['Active: "The engineer writes clean code."', 'Clean code is written by the engineer.', ['Clean code was written by the engineer.', 'Clean code is writing by the engineer.', 'Clean code wrote the engineer.'], 'Simple present passive uses is/are + past participle.'],
  ['Active: "She completed the quiz early."', 'The quiz was completed early by her.', ['The quiz is completed early by her.', 'The quiz has completed early by her.', 'The quiz had completed early.'], 'Simple past active becomes was/were + V3.'],
  ['Active: "They are testing the new API."', 'The new API is being tested by them.', ['The new API is tested by them.', 'The new API was being tested.', 'The new API has been tested.'], 'Present continuous passive uses is/are being + V3.'],
  ['Active: "He has fixed the login bug."', 'The login bug has been fixed by him.', ['The login bug was fixed by him.', 'The login bug is fixed by him.', 'The login bug had been fixed.'], 'Present perfect passive uses has/have been + V3.'],
  ['Active: "The panel will announce the results."', 'The results will be announced by the panel.', ['The results are announced by the panel.', 'The results will announce by the panel.', 'The results were announced.'], 'Simple future passive uses will be + V3.'],
  ['Active: "Close the exam browser window."', 'Let the exam browser window be closed.', ['The window is closed by you.', 'Let the window closed.', 'You close the window.'], 'Imperative sentences convert using "Let + object + be + V3".'],
  ['Active: "Someone stole my notebook."', 'My notebook was stolen.', ['My notebook is stolen.', 'My notebook has stolen.', 'My notebook had stolen by someone.'], 'Indefinite agent "someone" can be omitted in passive.'],
  ['Active: "They had deployed the update."', 'The update had been deployed by them.', ['The update was deployed.', 'The update has been deployed.', 'The update had deployed.'], 'Past perfect passive uses had been + V3.'],
  ['Active: "Who designed this dashboard?"', 'By whom was this dashboard designed?', ['By who was this dashboard designed?', 'Whom designed this dashboard?', 'Who was designed this dashboard?'], '"Who" converts to "By whom" in passive questions.'],
  ['Active: "Students must follow the guidelines."', 'The guidelines must be followed by students.', ['The guidelines must follow students.', 'The guidelines are must followed.', 'The guidelines were followed.'], 'Modal passive uses modal + be + V3.'],
  ['Active: "She was reviewing the resume."', 'The resume was being reviewed by her.', ['The resume was reviewed by her.', 'The resume is being reviewed.', 'The resume had been reviewed.'], 'Past continuous passive uses was/were being + V3.'],
  ['Active: "The server handles 500 requests."', '500 requests are handled by the server.', ['500 requests is handled by the server.', '500 requests were handled.', '500 requests are handling.'], 'Plural subject takes "are handled".'],
  ['Active: "Can you solve this puzzle?"', 'Can this puzzle be solved by you?', ['Can this puzzle solved by you?', 'Could this puzzle be solved?', 'This puzzle can solved.'], 'Keep the modal "Can" at the start with "be + V3".'],
  ['Active: "The mentor praised Priya."', 'Priya was praised by the mentor.', ['Priya is praised by the mentor.', 'Priya praised the mentor.', 'Priya has been praised.'], 'Simple past active converts to "was praised".'],
  ['Active: "He did not submit the form."', 'The form was not submitted by him.', ['The form is not submitted.', 'The form did not submitted.', 'The form had not submitted.'], 'Negative simple past passive uses "was not + V3".'],
  ['Active: "They will have finished the sprint."', 'The sprint will have been finished by them.', ['The sprint will finish.', 'The sprint has been finished.', 'The sprint would be finished.'], 'Future perfect passive uses "will have been + V3".'],
  ['Active: "We should optimize the query."', 'The query should be optimized by us.', ['The query should optimize us.', 'The query is optimized.', 'The query should optimizing.'], 'Modal "should" becomes "should be + V3".'],
  ['Active: "The team built a React app."', 'A React app was built by the team.', ['A React app is built by the team.', 'A React app built the team.', 'A React app has built.'], 'Simple past passive uses "was built".'],
  ['Active: "She keeps her notes organized."', 'Her notes are kept organized by her.', ['Her notes is kept organized.', 'Her notes were kept organized.', 'Her notes keep organized.'], 'Simple present plural passive uses "are kept".'],
  ['Active: "Did he pass the mock test?"', 'Was the mock test passed by him?', ['Is the mock test passed?', 'Did the mock test pass?', 'Has the mock test been passed?'], 'Past yes/no question uses "Was + object + V3".'],
].map(([q, ans, dist, exp]) => ({ q: `Convert to passive voice — ${q}`, ans, dist, exp }));

const engVocab = [
  ['Synonym of "AMBIGUOUS"', 'Unclear', ['Certain', 'Explicit', 'Definite'], '"Ambiguous" means open to multiple interpretations or unclear.'],
  ['Synonym of "BREVITY"', 'Conciseness', ['Lengthiness', 'Delay', 'Confusion'], '"Brevity" means concise, exact use of words.'],
  ['Synonym of "BENEVOLENT"', 'Kind', ['Cruel', 'Selfish', 'Hostile'], '"Benevolent" means well-meaning and kind.'],
  ['Synonym of "ELOQUENT"', 'Articulate', ['Mute', 'Awkward', 'Hesitant'], '"Eloquent" means fluent and persuasive in speech.'],
  ['Synonym of "EPHEMERAL"', 'Short-lived', ['Permanent', 'Eternal', 'Ancient'], '"Ephemeral" describes something lasting a very short time.'],
  ['Synonym of "FORTITUDE"', 'Courage', ['Fear', 'Timidity', 'Weakness'], '"Fortitude" means mental strength in adversity.'],
  ['Synonym of "GREGARIOUS"', 'Sociable', ['Shy', 'Isolated', 'Aloof'], '"Gregarious" means enjoying the company of others.'],
  ['Synonym of "IMPARTIAL"', 'Unbiased', ['Prejudiced', 'Partial', 'One-sided'], '"Impartial" means treating all sides fairly.'],
  ['Synonym of "MITIGATE"', 'Reduce', ['Worsen', 'Amplify', 'Ignore'], '"Mitigate" means to make less severe.'],
  ['Synonym of "OBSOLETE"', 'Outdated', ['Modern', 'Current', 'Fresh'], '"Obsolete" means no longer produced or used.'],
  ['Antonym of "OPTIMISTIC"', 'Pessimistic', ['Hopeful', 'Cheerful', 'Positive'], 'Opposite of expecting the best is expecting the worst.'],
  ['Antonym of "SCARCE"', 'Abundant', ['Rare', 'Limited', 'Sparse'], 'Opposite of scarce (rare) is abundant (plentiful).'],
  ['Antonym of "TRANSPARENT"', 'Opaque', ['Clear', 'Lucid', 'Open'], 'Opposite of see-through/clear is opaque.'],
  ['Antonym of "VOLATILE"', 'Stable', ['Unstable', 'Erratic', 'Fickle'], 'Opposite of rapidly changing is stable.'],
  ['Antonym of "EXPAND"', 'Contract', ['Grow', 'Enlarge', 'Widen'], 'Opposite of getting larger is contracting.'],
  ['Antonym of "EXPLICIT"', 'Implicit', ['Clear', 'Direct', 'Stated'], 'Opposite of stated openly is implied.'],
  ['Antonym of "HARMONY"', 'Discord', ['Peace', 'Unity', 'Agreement'], 'Opposite of harmony is conflict or discord.'],
  ['Antonym of "VERBOSE"', 'Concise', ['Wordy', 'Long-winded', 'Rambling'], 'Opposite of using too many words is concise.'],
  ['Antonym of "RIGID"', 'Flexible', ['Stiff', 'Hard', 'Fixed'], 'Opposite of inflexible is flexible.'],
  ['Antonym of "AUGMENT"', 'Diminish', ['Increase', 'Boost', 'Add'], 'Opposite of making greater is diminishing.'],
].map(([q, ans, dist, exp]) => ({ q: `${q}:`, ans, dist, exp }));

// =========================================================================
// 2. PROGRAMMING & CODING (5 topics × 20 = 100 unique questions)
// =========================================================================
const progC = [
  ['Header file required for printf() and scanf()?', 'stdio.h', ['stdlib.h', 'string.h', 'math.h'], 'Standard I/O declarations live in stdio.h.'],
  ['Operator used to get the memory address of a variable?', '&', ['*', '->', '%'], 'The ampersand (&) is the address-of operator.'],
  ['Operator used to dereference a pointer?', '*', ['&', '.', '::'], 'The asterisk (*) accesses the value at a pointer address.'],
  ['Which loop executes at least once even if condition is false?', 'do-while', ['for', 'while', 'switch'], 'do-while evaluates its condition after the body.'],
  ['Default storage class for local variables in C?', 'auto', ['static', 'extern', 'register'], 'Local variables are automatic unless specified otherwise.'],
  ['Function used to dynamically allocate zero-initialized memory?', 'calloc()', ['malloc()', 'free()', 'realloc()'], 'calloc() allocates and zeroes every byte.'],
  ['Function used to release heap memory?', 'free()', ['delete()', 'clear()', 'release()'], 'free() returns dynamically allocated memory to the heap.'],
  ['Character that terminates every C string?', '\\0', ['\\n', '\\t', 'EOF'], 'C strings are null-terminated with \\0.'],
  ['Format specifier for an integer (int)?', '%d', ['%f', '%c', '%p'], '%d prints signed decimal integers.'],
  ['Format specifier for a pointer address?', '%p', ['%d', '%s', '%ld'], '%p formats memory addresses in hex.'],
  ['Keyword that exits the innermost loop immediately?', 'break', ['continue', 'return', 'goto'], 'break terminates the enclosing loop or switch.'],
  ['Keyword that skips to the next loop iteration?', 'continue', ['break', 'skip', 'next'], 'continue jumps to the next iteration condition.'],
  ['sizeof(char) in C is guaranteed to be:', '1 byte', ['2 bytes', '4 bytes', '8 bytes'], 'The C standard defines sizeof(char) as 1 byte.'],
  ['Return value of main() indicating normal success?', '0', ['1', '-1', 'NULL'], 'Returning 0 signals successful exit to the OS.'],
  ['Which keyword prevents modifying a variable value?', 'const', ['volatile', 'static', 'extern'], 'const makes a variable read-only after initialization.'],
  ['Function to compare two C strings?', 'strcmp()', ['strcpy()', 'strlen()', 'strcat()'], 'strcmp() returns 0 when both strings are identical.'],
  ['Function to measure C string length (excluding \\0)?', 'strlen()', ['sizeof()', 'strcmp()', 'strchr()'], 'strlen() counts characters until the null terminator.'],
  ['Array index of the first element in C?', '0', ['1', '-1', 'Depends on type'], 'C arrays are zero-indexed.'],
  ['Keyword giving a variable persistent lifetime inside a function?', 'static', ['auto', 'register', 'const'], 'static locals retain their value across function calls.'],
  ['Operator that yields the remainder of integer division?', '%', ['/', '//', 'mod'], 'The modulo operator % computes division remainder.'],
].map(([q, ans, dist, exp]) => ({ q: `[C] ${q}`, ans, dist, exp }));

const progCpp = [
  ['STL container storing unique sorted elements?', 'std::set', ['std::vector', 'std::queue', 'std::stack'], 'std::set keeps unique keys in sorted order.'],
  ['STL container implementing a FIFO queue?', 'std::queue', ['std::stack', 'std::priority_queue', 'std::set'], 'std::queue processes items First-In, First-Out.'],
  ['STL dynamic array with O(1) amortized push_back?', 'std::vector', ['std::list', 'std::set', 'std::map'], 'std::vector stores elements contiguously and doubles capacity as needed.'],
  ['Keyword enabling runtime polymorphism in base classes?', 'virtual', ['inline', 'friend', 'static'], 'virtual enables dynamic dispatch through the vtable.'],
  ['Default access specifier for members of a C++ class?', 'private', ['public', 'protected', 'global'], 'class members default to private (struct defaults to public).'],
  ['Default access specifier for members of a C++ struct?', 'public', ['private', 'protected', 'internal'], 'struct members default to public for C compatibility.'],
  ['Operator used to access a member via pointer?', '->', ['.', '::', '&'], 'The arrow operator dereferences and accesses in one step.'],
  ['Operator used for scope resolution?', '::', ['->', '.', '=>'], ':: resolves namespaces, static members, and class scopes.'],
  ['Smart pointer expressing exclusive ownership?', 'std::unique_ptr', ['std::shared_ptr', 'std::weak_ptr', 'raw pointer'], 'std::unique_ptr cannot be copied, only moved.'],
  ['Smart pointer using reference counting?', 'std::shared_ptr', ['std::unique_ptr', 'std::auto_ptr', 'nullptr'], 'shared_ptr frees the object when the last owner is destroyed.'],
  ['Keyword representing a type-safe null pointer in C++11?', 'nullptr', ['NULL', '0L', 'void'], 'nullptr has type std::nullptr_t and avoids integer overload ambiguity.'],
  ['STL hash-table key-value container?', 'std::unordered_map', ['std::map', 'std::vector', 'std::deque'], 'unordered_map offers O(1) average lookup via hashing.'],
  ['STL sorted key-value container?', 'std::map', ['std::unordered_map', 'std::stack', 'std::list'], 'std::map uses a balanced BST keeping keys sorted.'],
  ['Function that runs automatically when an object is destroyed?', 'Destructor', ['Constructor', 'Friend function', 'Lambda'], 'The destructor (~ClassName) cleans up resources.'],
  ['Keyword allowing generic functions/classes in C++?', 'template', ['generic', 'auto', 'virtual'], 'Templates enable compile-time generic programming.'],
  ['Header needed for std::cout and std::cin?', 'iostream', ['stdio.h', 'vector', 'fstream'], 'iostream declares standard console stream objects.'],
  ['Function used to transfer ownership without copying?', 'std::move', ['std::copy', 'std::swap', 'std::bind'], 'std::move casts an lvalue to an rvalue reference.'],
  ['Keyword to prevent a derived class from overriding a virtual method?', 'final', ['const', 'static', 'sealed'], 'final marks a virtual function or class as non-overridable.'],
  ['Keyword checking at compile time that an override matches base signature?', 'override', ['virtual', 'new', 'final'], 'override catches mismatched signatures at compile time.'],
  ['Algorithm from <algorithm> sorting a range in O(n log n)?', 'std::sort', ['std::qsort_only', 'std::find', 'std::merge_only'], 'std::sort sorts random-access iterators efficiently.'],
].map(([q, ans, dist, exp]) => ({ q: `[C++] ${q}`, ans, dist, exp }));

const progJava = [
  ['Keyword preventing a Java class from being inherited?', 'final', ['static', 'private', 'abstract'], 'A final class cannot be subclassed.'],
  ['Root superclass of every class in Java?', 'Object', ['Class', 'System', 'Main'], 'java.lang.Object is the implicit parent of all classes.'],
  ['Interface storing unique key-value pairs?', 'Map', ['List', 'Set', 'Queue'], 'Map associates unique keys with values.'],
  ['List implementation backed by a resizable array?', 'ArrayList', ['LinkedList', 'HashSet', 'TreeSet'], 'ArrayList provides O(1) random index access.'],
  ['Set implementation guaranteeing sorted element order?', 'TreeSet', ['HashSet', 'LinkedHashSet', 'ArrayList'], 'TreeSet uses a Red-Black tree internally.'],
  ['Is Java String mutable or immutable?', 'Immutable', ['Mutable', 'Only in loops', 'Depends on JVM'], 'String objects cannot be modified once created.'],
  ['Mutable thread-safe string builder class?', 'StringBuffer', ['StringBuilder', 'String', 'CharSequence'], 'StringBuffer synchronizes its methods for thread safety.'],
  ['Faster non-synchronized mutable string class?', 'StringBuilder', ['StringBuffer', 'String', 'Object'], 'StringBuilder avoids synchronization overhead in single-threaded code.'],
  ['Keyword used to inherit from a superclass?', 'extends', ['implements', 'inherits', 'super'], 'Classes use extends for inheritance and implements for interfaces.'],
  ['Keyword used by a class to adopt an interface?', 'implements', ['extends', 'using', 'import'], 'implements binds a class to an interface contract.'],
  ['Component that executes compiled Java bytecode?', 'JVM', ['JDK', 'Maven', 'Javadoc'], 'The Java Virtual Machine interprets/JIT-compiles bytecode.'],
  ['Block that always executes after try/catch?', 'finally', ['final', 'finalize', 'throw'], 'finally runs whether an exception occurred or not.'],
  ['Keyword used to explicitly throw an exception instance?', 'throw', ['throws', 'catch', 'error'], 'throw raises an exception; throws declares it on a method signature.'],
  ['Package automatically imported in every Java file?', 'java.lang', ['java.util', 'java.io', 'java.sql'], 'Classes like String, Object, and System live in java.lang.'],
  ['Memory area where Java objects are allocated?', 'Heap', ['Stack', 'Registers', 'Code segment'], 'Objects live on the Heap and are garbage-collected.'],
  ['Method signature entry point of a standalone Java app?', 'public static void main(String[] args)', ['private void main()', 'static int main()', 'void start()'], 'JVM looks for public static void main(String[] args).'],
  ['Keyword referring to the immediate parent class instance?', 'super', ['this', 'parent', 'base'], 'super accesses parent constructors and overridden methods.'],
  ['Annotation marking a method meant to override a superclass method?', '@Override', ['@Overload', '@Suppress', '@Virtual'], '@Override triggers compile-time signature verification.'],
  ['Collection disallowing duplicate elements without sorting?', 'HashSet', ['ArrayList', 'LinkedList', 'Vector'], 'HashSet enforces uniqueness using hashing.'],
  ['Operator checking if an object is an instance of a type?', 'instanceof', ['typeof', 'is', 'in'], 'instanceof tests runtime class/interface compatibility.'],
].map(([q, ans, dist, exp]) => ({ q: `[Java] ${q}`, ans, dist, exp }));

const progPython = [
  ['Which Python collection is immutable?', 'tuple', ['list', 'dict', 'set'], 'Tuples cannot be changed after creation.'],
  ['Keyword used to define a function in Python?', 'def', ['func', 'function', 'fn'], 'def starts a Python function definition.'],
  ['Output of len([1, [2, 3], 4])?', '3', ['4', '2', '5'], 'The outer list has 3 top-level elements.'],
  ['Output of "hello"[::-1]?', '"olleh"', ['"hello"', '"o"', 'Error'], 'Step -1 reverses a string slice.'],
  ['Keyword to handle exceptions in Python?', 'try / except', ['try / catch', 'try / error', 'catch / throw'], 'Python uses try/except blocks.'],
  ['Built-in returning unique elements from an iterable?', 'set()', ['list()', 'tuple()', 'dict()'], 'Sets discard duplicate elements.'],
  ['List comprehension creating squares of 0..2?', '[x*x for x in range(3)]', ['(x*x for x in 3)', '[x^2 in range(3)]', 'list(0..2)'], 'Returns [0, 1, 4].'],
  ['Keyword returning a lazy value from a generator function?', 'yield', ['return', 'async', 'pass'], 'yield pauses the function and yields one item at a time.'],
  ['Operator for integer floor division?', '//', ['/', '%', 'div'], '// divides and floors the result.'],
  ['Operator for exponentiation in Python?', '**', ['^', 'pow_op', 'exp'], '** raises a number to a power (^ is bitwise XOR).'],
  ['Keyword representing a no-op placeholder statement?', 'pass', ['noop', 'skip', 'void'], 'pass satisfies syntax when no code is needed yet.'],
  ['Method adding a single element to the end of a list?', 'append()', ['extend()', 'push()', 'insert_end()'], 'append() adds one element in place.'],
  ['Method merging another iterable into a list?', 'extend()', ['append()', 'add()', 'merge()'], 'extend() appends each item from the iterable.'],
  ['Value returned when a function has no return statement?', 'None', ['null', 'undefined', '0'], 'Functions without return implicitly return None.'],
  ['Dictionary method safely fetching a key with default?', 'get()', ['fetch()', 'find()', 'lookup()'], 'd.get(key, default) avoids raising KeyError.'],
  ['Keyword for anonymous single-expression functions?', 'lambda', ['def', 'fn', 'arrow'], 'lambda x: x + 1 creates an inline function.'],
  ['Output of bool([]) in Python?', 'False', ['True', 'None', 'Error'], 'Empty containers are falsy in Python.'],
  ['Keyword used in context managers (e.g., opening files)?', 'with', ['using', 'manage', 'open_ctx'], 'with ensures __exit__ closes resources reliably.'],
  ['Type of {1, 2, 3} in Python?', 'set', ['dict', 'list', 'tuple'], 'Braces with single values create a set.'],
  ['Function pairing two iterables element-wise?', 'zip()', ['map()', 'filter()', 'range()'], 'zip() yields tuples of corresponding elements.'],
].map(([q, ans, dist, exp]) => ({ q: `[Python] ${q}`, ans, dist, exp }));

const progJS = [
  ['Keyword declaring a block-scoped variable that can be reassigned?', 'let', ['var', 'const', 'static'], 'let is block-scoped and mutable.'],
  ['Strict equality operator checking value AND type?', '===', ['==', '=', '!=='], '=== skips implicit type coercion.'],
  ['Output of typeof null in JavaScript?', '"object"', ['"null"', '"undefined"', '"boolean"'], 'Historical quirk in JS makes typeof null === "object".'],
  ['Method converting a JSON string into a JS object?', 'JSON.parse()', ['JSON.stringify()', 'Object.parse()', 'JSON.toObj()'], 'JSON.parse() parses valid JSON text.'],
  ['Method converting a JS object into a JSON string?', 'JSON.stringify()', ['JSON.parse()', 'String.from()', 'toJSON()'], 'JSON.stringify() serializes objects to JSON.'],
  ['Array method creating a new array by transforming every element?', 'map()', ['forEach()', 'filter()', 'reduce()'], 'map() returns a new array of equal length.'],
  ['Array method returning items passing a predicate test?', 'filter()', ['map()', 'find()', 'some()'], 'filter() keeps only elements returning truthy.'],
  ['Array method folding elements down to a single value?', 'reduce()', ['map()', 'slice()', 'push()'], 'reduce() runs an accumulator over every element.'],
  ['Microtask queue runs promises ___ setTimeout callbacks?', 'before', ['after', 'never with', 'inside'], 'Event loop drains microtasks before the next macrotask.'],
  ['Function returning true if input is an actual Array?', 'Array.isArray()', ['typeof arr', 'arr.isList()', 'isArr()'], 'Array.isArray() reliably distinguishes arrays from plain objects.'],
  ['Operator providing fallback only for null or undefined?', '??', ['||', '&&', '?:'], 'Nullish coalescing (??) preserves 0, false, and "".'],
  ['Optional chaining operator preventing null property crash?', '?.', ['..', '??', '->'], '?. short-circuits and evaluates to undefined.'],
  ['Promise method resolving when ALL promises succeed?', 'Promise.all()', ['Promise.race()', 'Promise.any()', 'Promise.one()'], 'Promise.all() rejects fast if any promise rejects.'],
  ['Keyword pausing execution inside an async function?', 'await', ['yield', 'defer', 'wait'], 'await suspends until the awaited Promise settles.'],
  ['Method combining arrays without mutating the originals?', 'concat()', ['splice()', 'push()', 'pop()'], 'concat() returns a brand-new merged array.'],
  ['Method adding/removing elements in place at any index?', 'splice()', ['slice()', 'join()', 'split()'], 'splice() mutates the array directly.'],
  ['Storage API persisting data across browser refreshes?', 'localStorage', ['sessionCache', 'tempStore', 'memMap'], 'localStorage persists key-value strings per origin.'],
  ['Built-in method attaching a click listener to a DOM node?', 'addEventListener()', ['onClickAdd()', 'listen()', 'attachClick()'], 'addEventListener("click", fn) is standard DOM API.'],
  ['Output of Boolean("") in JavaScript?', 'false', ['true', 'undefined', 'null'], 'Empty string "" is falsy.'],
  ['Syntax bundling remaining function arguments into an array?', '...rest', ['...copy', 'args[]', '*args'], 'Rest parameters collect remaining arguments into a real Array.'],
].map(([q, ans, dist, exp]) => ({ q: `[JavaScript] ${q}`, ans, dist, exp }));

// =========================================================================
// 3. QUANTITATIVE APTITUDE (5 topics × 20 = 100 unique questions)
// =========================================================================
const aptNumber = Array.from({ length: 20 }, (_, i) => {
  const a = 8 + i * 3;
  const b = 12 + i * 2;
  const isLcm = i % 2 === 0;
  const val = isLcm ? lcm(a, b) : gcd(a, b);
  return {
    q: `Find the ${isLcm ? 'LCM' : 'HCF'} of ${a} and ${b}.`,
    ans: String(val),
    dist: [String(val + 2), String(val + 6), String(Math.max(1, val - 1))],
    exp: isLcm
      ? `HCF(${a}, ${b}) = ${gcd(a, b)}, so LCM = (${a} × ${b}) / ${gcd(a, b)} = ${val}.`
      : `Greatest common divisor of ${a} and ${b} is ${val}.`,
  };
});

const aptPercent = Array.from({ length: 20 }, (_, i) => {
  const base = 100 + i * 50;
  const pct = 5 + (i % 6) * 5;
  const change = (base * pct) / 100;
  const inc = i % 2 === 0;
  const ans = inc ? base + change : base - change;
  return {
    q: `A number ${base} is ${inc ? 'increased' : 'decreased'} by ${pct}%. What is the new value?`,
    ans: String(ans),
    dist: [String(ans + 10), String(ans - 15), String(base + pct)],
    exp: `${pct}% of ${base} = ${change}. Result = ${base} ${inc ? '+' : '-'} ${change} = ${ans}.`,
  };
});

const aptProfit = Array.from({ length: 20 }, (_, i) => {
  const cp = 500 + i * 100;
  const rate = 5 + (i % 5) * 5;
  const sp = cp + (cp * rate) / 100;
  return {
    q: `An article with cost price ₹${cp} is sold at ${rate}% profit. What is its selling price?`,
    ans: `₹${sp}`,
    dist: [`₹${sp + 25}`, `₹${sp - 30}`, `₹${cp + rate}`],
    exp: `Profit = ${rate}% of ₹${cp} = ₹${(cp * rate) / 100}. SP = ₹${cp} + ₹${(cp * rate) / 100} = ₹${sp}.`,
  };
});

const aptTimeWork = Array.from({ length: 20 }, (_, i) => {
  const effA = 4 + i * 2;
  const effB = i % 2 === 0 ? effA + 4 : effA + 6;
  const combined = Number(((effA * effB) / (effA + effB)).toFixed(2));
  return {
    q: `Person A completes a job in ${effA} days and Person B in ${effB} days. Working together, in how many days will they finish?`,
    ans: `${combined} days`,
    dist: [`${Number((combined + 1.5).toFixed(2))} days`, `${Number((combined + 3).toFixed(2))} days`, `${Math.max(1, Number((combined - 1).toFixed(2)))} days`],
    exp: `Combined rate = 1/${effA} + 1/${effB}. Time = (${effA} × ${effB}) / (${effA} + ${effB}) = ${combined} days.`,
  };
});

const aptProb = Array.from({ length: 20 }, (_, i) => {
  const red = 2 + (i % 5);
  const blue = 3 + ((i * 2) % 6);
  const green = 1 + (i % 4);
  const total = red + blue + green;
  const target = i % 3 === 0 ? ['red', red] : i % 3 === 1 ? ['blue', blue] : ['green', green];
  const g = gcd(target[1], total);
  const ans = `${target[1] / g}/${total / g}`;
  return {
    q: `A bag has ${red} red, ${blue} blue, and ${green} green balls. What is the probability of picking a ${target[0]} ball at random?`,
    ans,
    dist: [`${target[1]}/${total + 1}`, `${Math.min(total - 1, target[1] + 1)}/${total}`, `1/${total}`],
    exp: `Total balls = ${total}. Favorable ${target[0]} balls = ${target[1]}. Simplified probability = ${ans}.`,
  };
});

// =========================================================================
// 4. LOGICAL REASONING (5 topics × 20 = 100 unique questions)
// =========================================================================
const reaSeries = Array.from({ length: 20 }, (_, i) => {
  const start = 2 + i;
  const diff = 3 + (i % 7);
  const seq = [start, start + diff, start + diff * 2, start + diff * 3];
  const next = start + diff * 4;
  return {
    q: `Find the next term in the number series: ${seq.join(', ')}, ___`,
    ans: String(next),
    dist: [String(next + diff), String(next - 2), String(next + 1)],
    exp: `Constant difference is +${diff}, so ${seq[3]} + ${diff} = ${next}.`,
  };
});

const reaWords = [
  'TEST', 'QUIZ', 'JAVA', 'CODE', 'DATA', 'NODE', 'GRID', 'BYTE', 'FLOW', 'HEAP',
  'SORT', 'TREE', 'LOOP', 'PATH', 'HASH', 'FILE', 'HOST', 'JOIN', 'KEYS', 'LOAD',
];
const shiftStr = (s, k) => s.split('').map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + k) % 26) + 65)).join('');

const reaCoding = reaWords.map((w, i) => {
  const shift = 1 + (i % 5);
  const ans = shiftStr(w, shift);
  return {
    q: `If every letter shifts forward by +${shift}, how is "${w}" coded?`,
    ans,
    dist: [shiftStr(w, shift + 1), shiftStr(w, shift + 2), shiftStr(w, (shift + 24) % 26)],
    exp: `Shifting each letter of ${w} forward by ${shift} gives ${ans}.`,
  };
});

const reaBlood = [
  ['My father’s only son’s daughter', 'Daughter', ['Sister', 'Niece', 'Mother'], 'Father’s only son is the speaker himself.'],
  ['My mother’s only daughter’s brother', 'Brother', ['Uncle', 'Father', 'Cousin'], 'Mother’s only daughter is speaker’s sister; her brother is speaker’s brother.'],
  ['My father’s sister', 'Aunt', ['Sister', 'Cousin', 'Grandmother'], 'Father’s sister is paternal aunt.'],
  ['My mother’s brother', 'Uncle', ['Brother', 'Nephew', 'Grandfather'], 'Mother’s brother is maternal uncle.'],
  ['My brother’s son', 'Nephew', ['Niece', 'Cousin', 'Uncle'], 'Sibling’s son is nephew.'],
  ['My sister’s daughter', 'Niece', ['Nephew', 'Aunt', 'Sister'], 'Sibling’s daughter is niece.'],
  ['My father’s father', 'Grandfather', ['Uncle', 'Father', 'Brother'], 'Parent’s father is grandfather.'],
  ['My mother’s mother', 'Grandmother', ['Aunt', 'Mother', 'Sister'], 'Parent’s mother is grandmother.'],
  ['My uncle’s son', 'Cousin', ['Brother', 'Nephew', 'Uncle'], 'Uncle’s child is cousin.'],
  ['My aunt’s daughter', 'Cousin', ['Sister', 'Niece', 'Aunt'], 'Aunt’s child is cousin.'],
  ['My wife’s father', 'Father-in-law', ['Uncle', 'Brother', 'Grandfather'], 'Spouse’s father is father-in-law.'],
  ['My husband’s mother', 'Mother-in-law', ['Aunt', 'Sister', 'Grandmother'], 'Spouse’s mother is mother-in-law.'],
  ['My daughter’s son', 'Grandson', ['Nephew', 'Son', 'Brother'], 'Child’s son is grandson.'],
  ['My son’s daughter', 'Granddaughter', ['Niece', 'Daughter', 'Cousin'], 'Child’s daughter is granddaughter.'],
  ['My brother’s wife', 'Sister-in-law', ['Aunt', 'Cousin', 'Mother'], 'Brother’s spouse is sister-in-law.'],
  ['My sister’s husband', 'Brother-in-law', ['Uncle', 'Cousin', 'Father'], 'Sister’s spouse is brother-in-law.'],
  ['My father’s mother', 'Grandmother', ['Aunt', 'Sister', 'Niece'], 'Father’s mother is paternal grandmother.'],
  ['My son’s mother (if male speaker)', 'Wife', ['Sister', 'Mother', 'Aunt'], 'Male speaker’s son’s mother is his wife.'],
  ['My mother’s husband', 'Father', ['Uncle', 'Brother', 'Grandfather'], 'Mother’s husband is father.'],
  ['My son’s brother', 'Son', ['Nephew', 'Brother', 'Uncle'], 'Your son’s brother is also your son.'],
].map(([clue, ans, dist, exp], i) => ({
  q: `Blood Relation #${i + 1}: How is "${clue}" related to the speaker?`,
  ans,
  dist,
  exp,
}));

const reaDirection = Array.from({ length: 20 }, (_, i) => {
  const n = 3 + i;
  const e = 2 + (i % 8);
  return {
    q: `A runner moves ${n} km North, turns right and runs ${e} km, then turns right again and runs ${n} km. What is the displacement from start?`,
    ans: `${e} km East`,
    dist: [`${n} km North`, `${e + 3} km West`, `${n + e} km South`],
    exp: `${n} km North and ${n} km South cancel out, leaving ${e} km East.`,
  };
});

const reaSeating = Array.from({ length: 20 }, (_, i) => {
  const groups = [
    ['A', 'B', 'C', 'D', 'E'],
    ['P', 'Q', 'R', 'S', 'T'],
    ['K', 'L', 'M', 'N', 'O'],
    ['U', 'V', 'W', 'X', 'Y'],
  ];
  const names = groups[Math.floor(i / 5)];
  const rot = i % 5;
  const row = names.map((_, idx) => names[(idx + rot) % 5]);
  const posIdx = i % 5;
  const labels = [
    'at the extreme left (1st)',
    'second from the left (2nd)',
    'in the middle (3rd)',
    'fourth from the left (4th)',
    'at the extreme right (5th)',
  ];
  return {
    q: `Five friends sit in a row in the order ${row.join(', ')} from left to right. Who sits ${labels[posIdx]}?`,
    ans: row[posIdx],
    dist: row.filter((_, idx) => idx !== posIdx).slice(0, 3),
    exp: `Reading the row left to right (${row.join(', ')}), position ${posIdx + 1} is occupied by ${row[posIdx]}.`,
  };
});

// =========================================================================
// 5. PLACEMENT & INTERVIEW PREPARATION (5 topics × 20 = 100 unique questions)
// =========================================================================
const makePlacementSet = (topicLabel, items) =>
  items.map(([q, ans, dist, exp]) => ({ q: `[${topicLabel}] ${q}`, ans, dist, exp }));

const plcHR = makePlacementSet('HR Interview', [
  ['Best structure for behavioral stories?', 'STAR method', ['CRUD', 'OSI', 'FIFO'], 'Situation, Task, Action, Result keeps stories clear.'],
  ['Ideal length for "Tell me about yourself"?', '60–90 seconds', ['10 seconds', '10 minutes', '25 minutes'], 'Concise pitches hold interviewer attention.'],
  ['Best response to "What is your weakness?"', 'Real area + improvement steps', ['Say you have none', 'Blame teammates', 'List major flaws'], 'Shows honesty and growth mindset.'],
  ['Why do interviewers ask "Why this company?"', 'Check genuine research & role fit', ['Test arithmetic', 'Trick you', 'Fill silence'], 'Tailored answers signal strong motivation.'],
  ['How to handle a question you do not know?', 'Acknowledge honestly & reason aloud', ['Guess wildly', 'Stay silent', 'Blame the exam'], 'Integrity matters more than bluffing.'],
  ['Best way to talk about a past conflict?', 'Focus on collaboration & resolution', ['Criticize coworker', 'Avoid teamwork', 'Hide the issue'], 'Emphasize empathy and outcomes.'],
  ['Should you ask questions at the end of an interview?', 'Yes, thoughtful role/team questions', ['No, leave immediately', 'Ask only about holidays', 'Refuse'], 'Thoughtful questions show engagement.'],
  ['Key trait evaluated in group discussions?', 'Balanced listening and clarity', ['Loudest voice', 'Interrupting others', 'Silence'], 'Constructive leadership beats volume.'],
  ['Best email follow-up timing after an interview?', 'Within 24 hours', ['After 2 months', 'Never', 'Every hour'], 'Prompt thank-you notes are professional.'],
  ['How to discuss salary expectations as a fresher?', 'Express flexibility & reference market range', ['Demand double', 'Refuse to answer rudely', 'Pick a random number'], 'Stay polite and informed.'],
  ['What does "culture fit" mean?', 'Alignment with team values and work style', ['Exact same hobbies', 'Same college', 'Same city'], 'Shared values enable smooth collaboration.'],
  ['When explaining a failure, emphasize:', 'Lessons learned and later success', ['Excuses', 'Other people’s faults', 'Giving up'], 'Accountability proves maturity.'],
  ['Best tone for professional communication?', 'Clear, respectful, and concise', ['Overly casual slang', 'Defensive', 'Vague'], 'Professional clarity builds trust.'],
  ['How to show reliability on your resume?', 'Quantified outcomes & shipped projects', ['Empty buzzwords', 'Unverified claims', 'Giant paragraphs'], 'Concrete metrics stand out.'],
  ['What should you prepare before a virtual interview?', 'Audio, camera, lighting, and quiet space', ['Nothing', 'Open 30 noisy tabs', 'Join 15 min late'], 'Prep eliminates avoidable friction.'],
  ['How to answer "Where do you see yourself in 5 years?"', 'Skill growth aligned with the role path', ['Running a rival firm', 'No idea', 'Retired'], 'Ambition aligned to the role works best.'],
  ['Best posture during an in-person interview?', 'Attentive, open, natural eye contact', ['Slouching', 'Staring at phone', 'Arms tightly crossed'], 'Body language reinforces confidence.'],
  ['Why do HR panels ask about college activities?', 'Gauge initiative, teamwork, and ownership', ['Fill time', 'Check sports scores only', 'Judge fashion'], 'Activities reveal soft skills.'],
  ['What does active listening involve?', 'Listening fully before responding thoughtfully', ['Drafting replies while interrupted', 'Looking away', 'Multitasking'], 'Shows respect and comprehension.'],
  ['Key rule when joining a new team?', 'Ask clarifying questions and deliver consistently', ['Ignore docs', 'Rewrite everything day 1', 'Work in isolation'], 'Reliability builds early trust.'],
]);

const plcTech = makePlacementSet('Technical Interview', [
  ['First step on receiving a coding problem?', 'Clarify constraints and edge cases', ['Code immediately', 'Skip analysis', 'Guess output'], 'Prevents solving the wrong problem.'],
  ['What is Big-O notation used for?', 'Growth rate of time/space with input size', ['Exact CPU seconds', 'Line count', 'Font size'], 'Big-O compares asymptotic efficiency.'],
  ['Difference between process and thread?', 'Threads share memory; processes isolate memory', ['Identical concepts', 'Processes have no CPU time', 'Threads cannot run code'], 'Shared address space makes threads lighter.'],
  ['What does REST stand for?', 'Representational State Transfer', ['Remote Execution Service Tool', 'Relational Storage Table', 'Random Event Stream'], 'REST is an architectural style for web APIs.'],
  ['HTTP status code for successful creation?', '201', ['200', '400', '500'], '201 Created follows resource creation.'],
  ['HTTP status code for server-side crash?', '500', ['200', '301', '404'], '500 indicates Internal Server Error.'],
  ['Primary purpose of a database index?', 'Speed up read/search queries', ['Encrypt rows', 'Delete duplicates', 'Compress images'], 'Indexes avoid full table scans.'],
  ['What is a race condition?', 'Outcome depends on unpredictable thread timing', ['Fast sorting', 'Network outage', 'Memory leak'], 'Synchronization prevents race conditions.'],
  ['What is recursion’s stopping rule called?', 'Base case', ['Loop break', 'Pointer', 'Pivot'], 'Without a base case, recursion overflows the stack.'],
  ['Benefit of unit testing?', 'Catches regressions early in isolated code', ['Replaces deployment', 'Removes need for Git', 'Slows builds only'], 'Fast feedback enables safe refactoring.'],
  ['What is idempotency in HTTP APIs?', 'Repeated identical calls produce the same state', ['Calls run twice as fast', 'Random output', 'Encrypted payload'], 'PUT and DELETE are designed to be idempotent.'],
  ['What does DNS resolve?', 'Domain names to IP addresses', ['IP to MAC', 'SQL to JSON', 'HTML to CSS'], 'DNS is the internet’s phonebook.'],
  ['Main difference between TCP and UDP?', 'TCP is reliable/ordered; UDP is faster/connectionless', ['UDP is encrypted only', 'TCP has no headers', 'Identical'], 'TCP guarantees delivery via ACKs.'],
  ['What is caching?', 'Storing frequently read data in faster memory', ['Deleting backups', 'Compiling code', 'Sorting logs'], 'Caching cuts latency and backend load.'],
  ['Why use version control (Git)?', 'Track history, branch safely, collaborate', ['Replace databases', 'Run browsers', 'Compile C'], 'Git enables reversible teamwork.'],
  ['What is SQL injection?', 'Untrusted input altering database query logic', ['Slow indexing', 'Backup failure', 'CSS bug'], 'Parameterized queries prevent SQL injection.'],
  ['Meaning of horizontal scaling?', 'Adding more machines/instances', ['Adding RAM to one box', 'Upgrading monitor', 'Renaming server'], 'Horizontal scaling distributes load across nodes.'],
  ['Meaning of vertical scaling?', 'Adding CPU/RAM to an existing machine', ['Adding servers', 'Adding users', 'Deleting logs'], 'Vertical scaling upgrades a single node.'],
  ['Why handle exceptions gracefully?', 'Prevent crashes and show clear error states', ['Hide every bug', 'Slow execution', 'Skip testing'], 'Good error handling preserves UX and diagnosability.'],
  ['What is a hash collision?', 'Two keys mapping to the same bucket', ['Zero memory', 'Syntax error', 'Deadlock'], 'Handled via chaining or open addressing.'],
]);

const plcJavaInt = makePlacementSet('Java Interview', [
  ['Why is String immutable in Java?', 'Security, caching, and thread safety', ['Speeds up mutation', 'No heap space', 'Required by syntax'], 'Immutability makes string pooling safe.'],
  ['Difference between == and equals()?', '== compares references; equals() compares content', ['Identical', '== only for strings', 'equals() only for ints'], 'Override equals() for value equality.'],
  ['If you override equals(), you must also override:', 'hashCode()', ['toString()', 'main()', 'clone()'], 'Hash-based collections rely on this contract.'],
  ['Difference between ArrayList and LinkedList?', 'ArrayList: fast index access; LinkedList: fast ends insert/remove', ['Same internal structure', 'LinkedList cannot grow', 'ArrayList is immutable'], 'Choose based on access patterns.'],
  ['Can an interface have default methods in Java 8+?', 'Yes', ['No', 'Only static', 'Only private'], 'Default methods allow interface evolution.'],
  ['Difference between checked and unchecked exceptions?', 'Checked must be caught/declared at compile time', ['No difference', 'Unchecked are faster', 'Checked only in main()'], 'IOException is checked; NullPointerException is unchecked.'],
  ['Purpose of the transient keyword?', 'Skip a field during serialization', ['Make constant', 'Create thread', 'Inline method'], 'Useful for sensitive or temporary fields.'],
  ['Purpose of the volatile keyword?', 'Ensure cross-thread visibility of writes', ['Prevent inheritance', 'Lock whole class', 'Cache forever'], 'volatile reads/writes go straight to main memory.'],
  ['Can a constructor be overridden?', 'No, constructors are not inherited', ['Yes always', 'Only private ones', 'Only with final'], 'Constructors can be overloaded, not overridden.'],
  ['What is garbage collection?', 'Automatic reclamation of unreachable heap objects', ['Manual free()', 'Compiling bytecode', 'Clearing stack frames'], 'GC frees developers from manual deallocation.'],
  ['Difference between abstract class and interface?', 'Abstract class can hold state/constructors; interface defines contracts', ['Identical', 'Interfaces have instance fields', 'Abstract classes cannot have methods'], 'A class can implement multiple interfaces.'],
  ['What is method overloading?', 'Same method name, different parameter list', ['Same signature in subclass', 'Private method', 'Static block'], 'Resolved at compile time (static polymorphism).'],
  ['What is method overriding?', 'Subclass redefines inherited method with same signature', ['Same class different params', 'Renaming method', 'Deleting parent'], 'Resolved at runtime (dynamic polymorphism).'],
  ['Can we overload main() in Java?', 'Yes, JVM still calls String[] args version', ['No, compile error', 'Never allowed', 'Only return int'], 'Extra main overloads act like normal methods.'],
  ['Does HashMap allow one null key?', 'Yes', ['No', 'Unlimited null keys', 'Only null values'], 'Hashtable forbids null keys; HashMap allows one.'],
  ['Thread-safe alternative to HashMap?', 'ConcurrentHashMap', ['ArrayList', 'TreeSet', 'LinkedList'], 'ConcurrentHashMap uses fine-grained locking.'],
  ['What does try-with-resources guarantee?', 'Auto-closes AutoCloseable resources', ['Retries forever', 'Skips exceptions', 'Runs on GPU'], 'Prevents leaked files/sockets.'],
  ['What is autoboxing?', 'Automatic primitive to wrapper conversion', ['Unboxing arrays', 'Encrypting ints', 'Casting strings'], 'e.g., int to Integer automatically.'],
  ['Are static methods overridden?', 'No, they are hidden (method hiding)', ['Yes at runtime', 'Only in interfaces', 'Always'], 'Static binding uses reference type.'],
  ['Default value of an uninitialized object reference field?', 'null', ['0', '""', 'undefined'], 'Instance references initialize to null.'],
]);

const plcPythonInt = makePlacementSet('Python Interview', [
  ['Which built-in type is immutable?', 'tuple', ['list', 'dict', 'set'], 'Tuples cannot be altered after creation.'],
  ['What is a decorator in Python?', 'Function wrapping another function to extend behavior', ['A class field', 'A loop keyword', 'A comment'], 'Applied with @decorator syntax.'],
  ['What is the GIL?', 'Global Interpreter Lock allowing one thread running Python bytecode at a time', ['Garbage Index Loader', 'Graphics Interface Layer', 'Grid Lock'], 'Affects CPU-bound multi-threading in CPython.'],
  ['Difference between "is" and "=="?', '"is" checks identity; "==" checks value equality', ['Identical', '"is" only for ints', '"==" only for strings'], 'Use "is None" for identity checks.'],
  ['What does *args accept?', 'Variable number of positional arguments', ['Only keyword args', 'Only 2 args', 'Return values'], 'Collected into a tuple.'],
  ['What does **kwargs accept?', 'Variable number of keyword arguments', ['Only positional args', 'Only ints', 'List slices'], 'Collected into a dictionary.'],
  ['Difference between shallow copy and deep copy?', 'Deep copy recursively clones nested objects', ['Identical', 'Shallow copies everything', 'Deep copy mutates original'], 'copy.deepcopy() handles nested mutables.'],
  ['What is a generator?', 'Iterator producing values lazily with yield', ['Eager list copy', 'Global variable', 'Class attribute'], 'Saves memory on large streams.'],
  ['Purpose of __init__ method?', 'Initializes newly created class instances', ['Deletes object', 'Imports module', 'Formats print'], 'Called automatically after __new__.'],
  ['What does PEP 8 define?', 'Official Python code style guide', ['Compiler flags', 'Package manager', 'Database API'], 'Covers naming, indentation, and layout.'],
  ['Difference between list and tuple performance?', 'Tuples are slightly smaller and faster', ['Lists are immutable', 'No difference', 'Tuples cannot store ints'], 'Fixed size simplifies memory layout.'],
  ['What is list comprehension?', 'Concise syntax to build a list from an iterable', ['Loop removal', 'SQL query', 'Type hint'], 'Readable and often faster than manual append loops.'],
  ['What does __name__ == "__main__" guard?', 'Code running only when script is executed directly', ['Imports only', 'Unit tests only', 'Comments'], 'Prevents side effects on import.'],
  ['Which structure offers O(1) average key lookup?', 'dict', ['list', 'tuple', 'str'], 'Dictionaries are hash tables.'],
  ['Purpose of virtual environments (venv)?', 'Isolate project dependencies per app', ['Speed up CPU', 'Replace Python', 'Compress code'], 'Prevents version conflicts.'],
  ['What is slicing?', 'Extracting a subsequence with [start:stop:step]', ['Deleting files', 'Merging dicts', 'Splitting threads'], 'Works on strings, lists, and tuples.'],
  ['Difference between remove() and pop() on a list?', 'remove(val) deletes by value; pop(idx) deletes by index and returns it', ['Identical', 'pop() deletes all', 'remove() returns index'], 'Use pop() for stack behavior.'],
  ['What is a closure?', 'Inner function remembering variables from enclosing scope', ['Global constant', 'Loop counter', 'Empty class'], 'Enables stateful helper functions.'],
  ['What does enumerate() yield?', '(index, item) pairs during iteration', ['Only keys', 'Sorted items', 'Reversed items'], 'Cleaner than manual index counters.'],
  ['What is duck typing?', 'Behavior/methods matter more than explicit class type', ['Strict compile casting', 'Only numeric types', 'Memory pooling'], 'If it walks and quacks like a duck...'],
]);

const plcSQLInt = makePlacementSet('SQL Interview', [
  ['Clause filtering aggregated groups?', 'HAVING', ['WHERE', 'ORDER BY', 'LIMIT'], 'HAVING runs after GROUP BY.'],
  ['Clause filtering rows before grouping?', 'WHERE', ['HAVING', 'GROUP BY', 'SELECT'], 'WHERE reduces rows entering aggregation.'],
  ['Command removing all rows quickly keeping schema?', 'TRUNCATE', ['DROP', 'ALTER', 'DELETE FROM WHERE'], 'TRUNCATE deallocates pages fast.'],
  ['Command deleting the entire table and schema?', 'DROP', ['TRUNCATE', 'DELETE', 'CLEAR'], 'DROP removes table definition too.'],
  ['JOIN returning only matching rows from both tables?', 'INNER JOIN', ['LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], 'Excludes non-matching rows.'],
  ['JOIN returning all left rows plus matches from right?', 'LEFT JOIN', ['INNER JOIN', 'CROSS JOIN', 'RIGHT JOIN'], 'Unmatched right columns become NULL.'],
  ['Constraint uniquely identifying each row (NOT NULL)?', 'PRIMARY KEY', ['FOREIGN KEY', 'INDEX', 'DEFAULT'], 'Uniquely identifies records.'],
  ['Constraint enforcing referential integrity across tables?', 'FOREIGN KEY', ['UNIQUE', 'CHECK', 'NOT NULL'], 'References a parent key.'],
  ['Keyword eliminating duplicate result rows?', 'DISTINCT', ['UNIQUE_ROW', 'SINGLE', 'FILTER'], 'SELECT DISTINCT removes duplicate tuples.'],
  ['Difference between UNION and UNION ALL?', 'UNION removes duplicates; UNION ALL keeps all rows', ['Identical', 'UNION ALL sorts', 'UNION is faster'], 'UNION ALL avoids deduplication overhead.'],
  ['Aggregate counting non-null values in a column?', 'COUNT(col)', ['SUM(col)', 'AVG(col)', 'LEN(col)'], 'COUNT(*) counts all rows including NULLs.'],
  ['Operator checking if a column has no value?', 'IS NULL', ['= NULL', '== NULL', 'EQUALS NULL'], 'SQL uses three-valued logic with IS NULL.'],
  ['Wildcard matching any sequence of characters in LIKE?', '%', ['_', '*', '?'], '_ matches a single character.'],
  ['What does COALESCE(a, b) return?', 'First non-NULL expression', ['Sum of a and b', 'Last NULL', 'Boolean'], 'Great for safe defaults.'],
  ['ACID property ensuring all-or-nothing execution?', 'Atomicity', ['Consistency', 'Isolation', 'Durability'], 'Transactions commit fully or roll back.'],
  ['ACID property ensuring committed data survives crashes?', 'Durability', ['Atomicity', 'Isolation', 'Consistency'], 'Backed by write-ahead logging.'],
  ['Keyword sorting results descending?', 'ORDER BY col DESC', ['SORT DESC', 'GROUP DESC', 'ASC BY'], 'Default sort order is ASC.'],
  ['Clause limiting returned row count in MySQL?', 'LIMIT', ['TOP_ONLY', 'ROWMAX', 'CAP'], 'e.g., LIMIT 10.'],
  ['Normal form removing transitive dependencies?', '3NF', ['1NF', '2NF', 'UNF'], 'Non-key attributes depend only on keys.'],
  ['Window function assigning unique sequential numbers?', 'ROW_NUMBER()', ['RANK()', 'COUNT()', 'AVG()'], 'Ranks rows without collapsing them.'],
]);

// =========================================================================
// 6. CORE COMPUTER SCIENCE (5 topics × 20 = 100 unique questions)
// =========================================================================
const makeCSSet = (topicLabel, items) =>
  items.map(([q, ans, dist, exp]) => ({ q: `[${topicLabel}] ${q}`, ans, dist, exp }));

const csOS = makeCSSet('OS', [
  ['Scheduling algorithm prone to starvation of long jobs?', 'SJF', ['Round Robin', 'FCFS', 'Multilevel with aging'], 'Short arrivals can keep delaying long jobs.'],
  ['Preemptive scheduling giving each process a fixed time quantum?', 'Round Robin', ['SJF', 'FCFS', 'LIFO'], 'Ideal for time-sharing systems.'],
  ['Which is NOT a Coffman deadlock condition?', 'Preemption', ['Mutual Exclusion', 'Hold and Wait', 'Circular Wait'], 'Deadlock requires NO Preemption.'],
  ['Memory management scheme dividing memory into fixed-size pages?', 'Paging', ['Segmentation', 'Compaction', 'Swapping'], 'Eliminates external fragmentation.'],
  ['Occurs when OS spends more time paging than executing?', 'Thrashing', ['Starvation', 'Deadlock', 'Polling'], 'Happens when working set exceeds RAM.'],
  ['Rapid switching of CPU from one process to another?', 'Context Switch', ['Spooling', 'Caching', 'Booting'], 'Saves/restores PCB register state.'],
  ['Structure storing metadata for a single process?', 'PCB (Process Control Block)', ['TLB', 'Inode', 'Frame'], 'Holds PID, state, registers, and scheduling info.'],
  ['Hardware cache speeding up virtual-to-physical translation?', 'TLB', ['ALU', 'DMA', 'ROM'], 'Translation Lookaside Buffer caches page table entries.'],
  ['Synchronization primitive allowing N concurrent holders?', 'Counting Semaphore', ['Mutex', 'Spinlock', 'Pipe'], 'Mutex is strictly binary (1 holder).'],
  ['Page replacement policy evicting the page unused longest?', 'LRU', ['FIFO', 'MRU', 'Random'], 'Least Recently Used approximates optimal replacement.'],
  ['Belady’s Anomaly can occur in which page replacement algorithm?', 'FIFO', ['LRU', 'Optimal', 'LFU'], 'More frames can oddly cause more faults in FIFO.'],
  ['Mode where privileged hardware instructions execute?', 'Kernel Mode', ['User Mode', 'Safe Mode', 'Read Mode'], 'User apps enter kernel mode via system calls.'],
  ['Mechanism letting user programs request OS services?', 'System Call', ['Macro', 'Pointer', 'CSS Event'], 'Transitions CPU safely into kernel space.'],
  ['Internal fragmentation occurs mainly in:', 'Paging', ['Linked allocation', 'Registers', 'Pipes'], 'Unused space inside the last allocated fixed page.'],
  ['Algorithm avoiding deadlock using safe sequences?', 'Banker’s Algorithm', ['Kadane’s Algorithm', 'Dijkstra’s', 'Bubble Sort'], 'Checks safety before granting resources.'],
  ['File system metadata structure in Unix/Linux?', 'Inode', ['Sector', 'Register', 'Socket'], 'Stores permissions, size, and block pointers.'],
  ['IPC mechanism using shared RAM between processes?', 'Shared Memory', ['DNS', 'HTTP', 'SMTP'], 'Fastest form of inter-process communication.'],
  ['Virtual memory lets programs exceed:', 'Physical RAM size', ['CPU clock speed', 'Disk capacity', 'Bus width'], 'Uses secondary storage as backing store.'],
  ['Child process that finished executing before parent reads exit status?', 'Zombie Process', ['Orphan', 'Daemon', 'Thread'], 'Awaits wait() call from parent.'],
  ['Background process serving requests without a terminal?', 'Daemon', ['Zombie', 'Kernel', 'Scheduler'], 'e.g., sshd, cron.'],
]);

const csCN = makeCSSet('Networks', [
  ['OSI layer responsible for IP routing?', 'Network Layer', ['Data Link', 'Transport', 'Session'], 'Layer 3 handles logical addressing.'],
  ['OSI layer responsible for MAC addresses and frames?', 'Data Link Layer', ['Network', 'Physical', 'Application'], 'Layer 2 delivers frames hop-to-hop.'],
  ['OSI layer providing end-to-end reliable transport?', 'Transport Layer', ['Network', 'Presentation', 'Physical'], 'Layer 4 hosts TCP and UDP.'],
  ['Default port for HTTPS?', '443', ['80', '22', '53'], 'Encrypted HTTP over TLS.'],
  ['Default port for HTTP?', '80', ['443', '21', '25'], 'Unencrypted web traffic.'],
  ['Default port for SSH?', '22', ['23', '80', '110'], 'Secure remote shell.'],
  ['Default port for DNS?', '53', ['80', '443', '25'], 'Domain name resolution.'],
  ['TCP connection setup sequence?', 'Three-way handshake (SYN, SYN-ACK, ACK)', ['Two-way ping', 'Broadcast only', 'ARP flood'], 'Establishes synchronized sequence numbers.'],
  ['Protocol mapping IP address to MAC address on a LAN?', 'ARP', ['DNS', 'DHCP', 'HTTP'], 'Address Resolution Protocol.'],
  ['Protocol automatically assigning IP addresses to clients?', 'DHCP', ['DNS', 'FTP', 'ICMP'], 'Dynamic Host Configuration Protocol.'],
  ['Protocol used by ping to check reachability?', 'ICMP', ['TCP', 'UDP', 'SMTP'], 'Internet Control Message Protocol.'],
  ['Length of an IPv4 address?', '32 bits', ['16 bits', '64 bits', '128 bits'], 'Written as 4 decimal octets.'],
  ['Length of an IPv6 address?', '128 bits', ['32 bits', '64 bits', '256 bits'], 'Huge address space in hex.'],
  ['Protocol used to send outgoing email?', 'SMTP', ['IMAP', 'POP3', 'FTP'], 'Simple Mail Transfer Protocol.'],
  ['Device connecting different IP networks?', 'Router', ['Hub', 'Repeater', 'Patch panel'], 'Operates at Layer 3.'],
  ['Device forwarding frames using MAC table inside a LAN?', 'Switch', ['Modem', 'Repeater', 'Cable'], 'Operates at Layer 2.'],
  ['Technique splitting one network into smaller networks?', 'Subnetting', ['Tunneling', 'NAT', 'Spoofing'], 'Improves routing efficiency and isolation.'],
  ['What does NAT stand for?', 'Network Address Translation', ['Node Access Table', 'Net Auto Transfer', 'Name Alias Tool'], 'Maps private LAN IPs to public IPs.'],
  ['Max valid hosts in a /24 IPv4 subnet?', '254', ['256', '128', '512'], '2^8 - 2 (minus network and broadcast).'],
  ['Stateless application protocol powering the web?', 'HTTP', ['FTP', 'SSH', 'SNMP'], 'Each request is independent without cookies/sessions.'],
]);

const csDBMS = makeCSSet('DBMS', [
  ['"A" in ACID stands for:', 'Atomicity', ['Availability', 'Aggregation', 'Alignment'], 'All-or-nothing transaction execution.'],
  ['"C" in ACID stands for:', 'Consistency', ['Concurrency', 'Compression', 'Caching'], 'Preserves database invariants.'],
  ['"I" in ACID stands for:', 'Isolation', ['Indexing', 'Inheritance', 'Integrity'], 'Concurrent transactions stay isolated.'],
  ['"D" in ACID stands for:', 'Durability', ['Distribution', 'Duplication', 'Delay'], 'Committed data survives crashes.'],
  ['1NF requires every column to hold:', 'Atomic (indivisible) values', ['Only integers', 'JSON arrays', 'Foreign keys'], 'No repeating groups or nested tables.'],
  ['2NF removes which anomaly?', 'Partial dependency', ['Transitive dependency', 'Multivalued dependency', 'Join loss'], 'Non-key attributes depend on full composite key.'],
  ['3NF removes which anomaly?', 'Transitive dependency', ['Partial dependency', 'Null keys', 'Primary keys'], 'Non-key cannot depend on another non-key.'],
  ['Attribute uniquely identifying a tuple?', 'Candidate Key', ['Foreign Key', 'Non-prime attr', 'View'], 'Minimal superkey.'],
  ['Virtual table defined by a SQL query?', 'View', ['Trigger', 'Index', 'Heap'], 'Does not necessarily store copied data.'],
  ['Action automatically firing on INSERT/UPDATE/DELETE?', 'Trigger', ['View', 'Schema', 'Constraint'], 'Runs procedural logic on table events.'],
  ['Phenomenon reading uncommitted changes from another transaction?', 'Dirty Read', ['Phantom Read', 'Deadlock', 'Lost Update'], 'Prevented by READ COMMITTED+.'],
  ['Data structure commonly used for SQL B-Tree indexes?', 'B+ Tree', ['Stack', 'Queue', 'Array'], 'Keeps leaf nodes linked for fast range scans.'],
  ['Diagram modeling entities, attributes, and relationships?', 'ER Diagram', ['Flowchart', 'Gantt chart', 'Pie chart'], 'Blueprint for relational schema design.'],
  ['Command undoing uncommitted transaction changes?', 'ROLLBACK', ['COMMIT', 'DROP', 'ALTER'], 'Reverts to last committed state.'],
  ['Command permanently saving transaction changes?', 'COMMIT', ['ROLLBACK', 'SAVEPOINT', 'PAUSE'], 'Makes updates durable.'],
  ['Referential integrity forbids:', 'Orphan foreign key values', ['Primary keys', 'Indexes', 'Views'], 'Every FK must match a parent PK or be NULL.'],
  ['Relational algebra operator selecting rows?', 'Selection (σ)', ['Projection (π)', 'Cartesian (×)', 'Union (∪)'], 'Filters horizontal subsets.'],
  ['Relational algebra operator selecting columns?', 'Projection (π)', ['Selection (σ)', 'Join (⋈)', 'Diff (−)'], 'Filters vertical subsets.'],
  ['NoSQL store optimized for key-value lookups?', 'Redis', ['PostgreSQL', 'MySQL', 'Oracle'], 'In-memory key-value data store.'],
  ['CAP theorem states distributed stores pick at most two of:', 'Consistency, Availability, Partition tolerance', ['Cache, API, Proxy', 'CPU, Area, Power', 'Code, Auth, Perf'], 'Partitions force a C vs A trade-off.'],
]);

const csSE = makeCSSet('Software Eng', [
  ['Fixed 1–4 week Agile Scrum iteration?', 'Sprint', ['Milestone', 'Epic', 'Release note'], 'Delivers a potentially shippable increment.'],
  ['Prioritized list of product features/fixes in Scrum?', 'Product Backlog', ['Sprint Review', 'Burnout', 'Schema'], 'Owned by the Product Owner.'],
  ['Lowest, fastest layer of the testing pyramid?', 'Unit Tests', ['E2E Tests', 'Manual QA', 'Beta'], 'Quickly verifies isolated functions.'],
  ['Testing verifying interaction between modules/services?', 'Integration Testing', ['Unit Testing', 'Static Lint', 'Code Review'], 'Catches contract mismatches.'],
  ['Testing software against real user workflows?', 'End-to-End Testing', ['Unit Testing', 'Mocking', 'Profiling'], 'Validates full stack paths.'],
  ['SDLC model moving strictly sequentially phase by phase?', 'Waterfall', ['Scrum', 'Kanban', 'Spiral'], 'Less flexible to late requirement changes.'],
  ['SOLID "S" stands for:', 'Single Responsibility Principle', ['Static Return', 'Simple Routing', 'Safe Recursion'], 'A module should have one reason to change.'],
  ['SOLID "O" stands for:', 'Open/Closed Principle', ['Object/Class', 'Online/Offline', 'Order/Count'], 'Open for extension, closed for modification.'],
  ['DRY principle stands for:', 'Don’t Repeat Yourself', ['Debug Run Yield', 'Deploy Release Yearly', 'Data Read Yes'], 'Avoid duplicating knowledge/logic.'],
  ['Practice of automatically building & testing on every push?', 'CI (Continuous Integration)', ['Waterfall', 'Hotfix', 'Shadow IT'], 'Keeps main branch healthy.'],
  ['Automatically shipping verified builds to production?', 'CD (Continuous Delivery/Deployment)', ['Manual FTP', 'Scrum', 'Linting'], 'Reduces release risk and cycle time.'],
  ['Peer inspection of code changes before merge?', 'Code Review', ['Compilation', 'Unit Test', 'Deployment'], 'Shares context and catches bugs early.'],
  ['Cost of quick hacks that slow future changes?', 'Technical Debt', ['Latency', 'Deadlock', 'Regression'], 'Managed via steady refactoring.'],
  ['Improving code structure without changing external behavior?', 'Refactoring', ['Patching', 'Compiling', 'Branching'], 'Keeps codebase maintainable.'],
  ['Bug reappearing after a previously working feature changes?', 'Regression', ['Deadlock', 'Timeout', 'Overflow'], 'Prevented by automated tests.'],
  ['Test where tester has full knowledge of internal code?', 'White-box Testing', ['Black-box', 'Smoke', 'UAT'], 'Targets branches, paths, and coverage.'],
  ['Test focusing only on inputs and outputs?', 'Black-box Testing', ['White-box', 'Unit lint', 'Static scan'], 'Ignores internal implementation.'],
  ['Quick basic check verifying a build starts and core paths work?', 'Smoke Testing', ['Stress Test', 'Load Test', 'Soak Test'], 'Runs before deeper QA.'],
  ['High coupling between modules means:', 'Changes ripple tightly across modules', ['Easy reuse', 'Zero dependencies', 'Fast builds'], 'Aim for low coupling, high cohesion.'],
  ['High cohesion inside a module means:', 'Elements work closely toward one clear purpose', ['Unrelated mixed logic', 'Global state', 'Spaghetti code'], 'Improves readability and reuse.'],
]);

const csArch = makeCSSet('Architecture', [
  ['Fastest storage tier inside the CPU?', 'Registers', ['L1 Cache', 'RAM', 'SSD'], 'Zero-bus-latency storage inside cores.'],
  ['Architecture storing code and data in the same memory?', 'Von Neumann', ['Harvard', 'RISC-only', 'GPU'], 'Standard general-purpose computer model.'],
  ['Architecture with separate code and data memories?', 'Harvard', ['Von Neumann', 'Cloud', 'Bus'], 'Common in microcontrollers/DSPs.'],
  ['Technique overlapping instruction fetch, decode, and execute?', 'Pipelining', ['Swapping', 'Paging', 'Mirroring'], 'Boosts instruction throughput.'],
  ['Small fast memory bridging CPU and main RAM?', 'Cache Memory', ['HDD', 'Tape', 'USB'], 'Exploits temporal and spatial locality.'],
  ['Tendency to reuse recently accessed addresses?', 'Temporal Locality', ['Spatial Locality', 'Thrashing', 'Alignment'], 'Justifies caching hot variables.'],
  ['Tendency to access addresses near recently used ones?', 'Spatial Locality', ['Temporal Locality', 'Branching', 'Polling'], 'Justifies fetching cache lines.'],
  ['Unit executing arithmetic and bitwise logic?', 'ALU', ['CU', 'MMU', 'BIOS'], 'Arithmetic Logic Unit.'],
  ['Register storing the address of the next instruction?', 'Program Counter (PC)', ['Accumulator', 'IR', 'SP'], 'Increments after instruction fetch.'],
  ['Register holding the currently decoded instruction?', 'Instruction Register (IR)', ['PC', 'SP', 'MAR'], 'Feeds the control unit.'],
  ['Instruction set philosophy using simple fixed-length instructions?', 'RISC', ['CISC', 'BIOS', 'SATA'], 'e.g., ARM, RISC-V.'],
  ['Instruction set philosophy with richer variable-length instructions?', 'CISC', ['RISC', 'ALU', 'DMA'], 'e.g., x86.'],
  ['Mechanism letting peripherals transfer to RAM bypassing CPU?', 'DMA', ['IRQ', 'PIO', 'TLS'], 'Direct Memory Access frees CPU cycles.'],
  ['Byte order storing least significant byte at lowest address?', 'Little-Endian', ['Big-Endian', 'ASCII', 'Parity'], 'Used by x86/x86-64.'],
  ['Byte order storing most significant byte at lowest address?', 'Big-Endian', ['Little-Endian', 'UTF-8', 'Hex'], 'Standard network byte order.'],
  ['Hazard occurring when an instruction depends on an earlier result?', 'Data Hazard', ['Structural Hazard', 'Cache Miss', 'Page Fault'], 'Mitigated by forwarding/bypassing.'],
  ['Hazard caused by branches changing instruction flow?', 'Control Hazard', ['Data Hazard', 'Bus Error', 'Overflow'], 'Mitigated by branch prediction.'],
  ['Non-volatile firmware initializing hardware at boot?', 'BIOS / UEFI', ['RAM', 'L2 Cache', 'ALU'], 'Hands control to the OS bootloader.'],
  ['CPU clock speed measured in GHz represents:', 'Billions of cycles per second', ['MB of RAM', 'Cache lines', 'Disk RPM'], '1 GHz = 10^9 cycles/sec.'],
  ['Number of bits in a byte?', '8', ['4', '16', '32'], 'Standard octet unit.'],
]);

export const allCategoryQuestions = [
  // English (100)
  ...buildFromTemplates('english', 'eng-verbs', 'cat-eng-verbs', engVerbs),
  ...buildFromTemplates('english', 'eng-nouns', 'cat-eng-nouns', engNouns),
  ...buildFromTemplates('english', 'eng-articles', 'cat-eng-articles', engArticles),
  ...buildFromTemplates('english', 'eng-voice', 'cat-eng-voice', engVoice),
  ...buildFromTemplates('english', 'eng-vocab', 'cat-eng-vocab', engVocab),

  // Programming (100)
  ...buildFromTemplates('programming', 'prog-c', 'cat-prog-c', progC),
  ...buildFromTemplates('programming', 'prog-cpp', 'cat-prog-cpp', progCpp),
  ...buildFromTemplates('programming', 'prog-java', 'cat-prog-java', progJava),
  ...buildFromTemplates('programming', 'prog-python', 'cat-prog-py', progPython),
  ...buildFromTemplates('programming', 'prog-js', 'cat-prog-js', progJS),

  // Aptitude (100)
  ...buildFromTemplates('aptitude', 'apt-number', 'cat-apt-num', aptNumber),
  ...buildFromTemplates('aptitude', 'apt-percentage', 'cat-apt-pct', aptPercent),
  ...buildFromTemplates('aptitude', 'apt-profit', 'cat-apt-prof', aptProfit),
  ...buildFromTemplates('aptitude', 'apt-time-work', 'cat-apt-tw', aptTimeWork),
  ...buildFromTemplates('aptitude', 'apt-prob', 'cat-apt-prob', aptProb),

  // Reasoning (100)
  ...buildFromTemplates('reasoning', 'rea-num-series', 'cat-rea-ser', reaSeries),
  ...buildFromTemplates('reasoning', 'rea-coding', 'cat-rea-cod', reaCoding),
  ...buildFromTemplates('reasoning', 'rea-blood', 'cat-rea-bld', reaBlood),
  ...buildFromTemplates('reasoning', 'rea-direction', 'cat-rea-dir', reaDirection),
  ...buildFromTemplates('reasoning', 'rea-seating', 'cat-rea-seat', reaSeating),

  // Placement Prep (100)
  ...buildFromTemplates('placement', 'plc-hr', 'cat-plc-hr', plcHR),
  ...buildFromTemplates('placement', 'plc-tech', 'cat-plc-tech', plcTech),
  ...buildFromTemplates('placement', 'plc-java', 'cat-plc-java', plcJavaInt),
  ...buildFromTemplates('placement', 'plc-python', 'cat-plc-py', plcPythonInt),
  ...buildFromTemplates('placement', 'plc-sql', 'cat-plc-sql', plcSQLInt),

  // Core CS (100)
  ...buildFromTemplates('core-cs', 'cs-os', 'cat-cs-os', csOS),
  ...buildFromTemplates('core-cs', 'cs-cn', 'cat-cs-cn', csCN),
  ...buildFromTemplates('core-cs', 'cs-dbms', 'cat-cs-dbms', csDBMS),
  ...buildFromTemplates('core-cs', 'cs-se', 'cat-cs-se', csSE),
  ...buildFromTemplates('core-cs', 'cs-arch', 'cat-cs-arch', csArch),
];
