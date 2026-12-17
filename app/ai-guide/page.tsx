import Navbar from "../../components/Navbar";

export default function AiGuidePage() {
  return (
    <div className="min-h-screen bg-rose-50/80 text-rose-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-rose-800">AI GUIDE</h1>
        </header>

        <section className="mb-8 rounded-2xl border border-rose-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-extrabold tracking-wide text-rose-800">
            TUTORIAL FOR USING AI
          </h2>

          <article className="space-y-5 text-sm leading-7 text-rose-700">
            <h3 className="text-2xl font-bold leading-tight text-rose-800">
              How to Practice English Using AI Applications: Pi AI and SmallTalk2Me
            </h3>

            <p>
              Learning English can be easier when we use the right tools. One way to practice is by
              using AI applications that allow us to communicate and receive feedback. Two
              applications that can help us practice English are Pi AI and SmallTalk2Me. Both are
              useful for improving speaking skills, but they have different features. Here is a
              simple guide on how to use them.
            </p>

            <h4 className="pt-2 text-lg font-bold text-rose-800">A. How to Use Pi AI</h4>
            <p>
              Pi AI is an AI application that allows users to have conversations naturally. You can
              use it to practice everyday English and become more comfortable speaking with others.
            </p>

            <div>
              <h5 className="font-bold text-rose-800">Step 1: Open Pi AI</h5>
              <p>
                Open your browser and visit the Pi AI website or access the application if it is
                available on your device.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 2: Start a Conversation</h5>
              <p>
                Once you enter Pi AI, start a new conversation. You can introduce yourself or
                directly ask the AI to help you practice English.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 3: Choose a Topic</h5>
              <p>
                Choose a topic that you are interested in, such as hobbies, movies, college life, or
                daily activities. You can also ask Pi AI to choose a topic for you.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 4: Practice Speaking</h5>
              <p>
                Use the voice feature to communicate with Pi AI. Listen to its questions and answer
                them in English. Try to answer using complete sentences instead of just a few words.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 5: Ask for Corrections</h5>
              <p>
                If you are unsure about your grammar or vocabulary, ask Pi AI to correct your
                sentences and explain your mistakes. You can also ask for alternative expressions
                that sound more natural.
              </p>
            </div>

            <h4 className="pt-2 text-lg font-bold text-rose-800">B. How to Use SmallTalk2Me</h4>
            <p>
              SmallTalk2Me is an online platform that helps users practice their English speaking
              skills through different exercises and speaking assessments.
            </p>

            <div>
              <h5 className="font-bold text-rose-800">Step 1: Visit the Website</h5>
              <p>
                Open your browser and go to the SmallTalk2Me website. Once the page loads, explore
                the available speaking practice features.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 2: Choose a Speaking Exercise</h5>
              <p>
                Select an exercise based on what you want to practice. You can explore activities
                such as speaking tests or interview simulations.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 3: Follow the Instructions</h5>
              <p>
                Read the instructions carefully before starting. Make sure you understand what you
                need to do in each exercise.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 4: Record Your Answer</h5>
              <p>
                When the exercise begins, answer the questions in English using your microphone. Try
                to speak clearly and express your ideas naturally. Do not worry too much about making
                mistakes.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-rose-800">Step 5: Check Your Feedback</h5>
              <p>
                After completing the exercise, review the feedback provided by the platform. Pay
                attention to the areas that need improvement, such as pronunciation, fluency, and
                vocabulary.
              </p>
            </div>

            <p>
              Practicing English does not have to be difficult or expensive. With Pi AI and
              SmallTalk2Me, students can practice speaking English in different ways. Pi AI is useful
              for everyday conversations, while SmallTalk2Me provides structured speaking exercises
              and feedback. By following these steps and practicing regularly, we can gradually
              improve our English and become more confident speakers.
            </p>
          </article>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mb-4 text-xl font-extrabold tracking-wide text-rose-800">
            MY EXPERIENCE USING AI
          </h2>
          <a
            href="https://drive.google.com/file/d/1xWSwdP0x8ZtmGKLNCw04asGCIVeLcyMn/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pink-700"
          >
            Watch My AI Experience
          </a>
        </section>
      </main>
    </div>
  );
}
