📄 Secret Binary Messenger – README
Project Name

Secret Binary Messenger


🔹 Description

Secret Binary Messenger is a web-based prototype that allows users to send and receive messages encoded in binary.

The main goal is not to provide absolute security, but to create a sense of privacy and secrecy, preventing casual observers from easily reading messages.

This project also serves as a learning and experimentation platform, showcasing text-to-binary conversion, message persistence, and privacy concepts.

Additionally, the repository includes the original Decimal-to-Binary Converter project, which inspired this messenger. This allows you to compare the evolution of the app and understand the improvements made.


🔹 Features

New Messenger Features:

Send messages in binary – Converts text input into binary (ASCII) before displaying it.
Receive messages – Messages appear in binary in the other user’s inbox.
Toggle binary ↔ original text – Click a message to switch between binary and original text.
Persistence – Messages are saved in localStorage to survive page refreshes.
Independent inboxes – Each user has a separate history of sent and received messages.

Legacy Converter Features (from Decimal-to-Binary project):

Converts decimal numbers to binary.
Demonstrates recursive conversion and call stack visualization.
Provides a simple animation of the conversion process.


🔹 Technologies Used
HTML – Interface structure for both projects.
CSS – Styling with dark cyberpunk theme and neon highlights.
JavaScript – Core logic for binary conversion, message handling, and animations.
LocalStorage – Persistent message storage for the messenger.


🔹 Project Structure
/project-root
│
├─ index-old.html          # Original Decimal-to-Binary Converter
├─ css/style-old.css       # Styles for the old project
├─ js/index-old.js         # Logic for old project
│
├─ index-new.html          # Secret Binary Messenger interface
├─ css/style-new.css       # Styles for messenger
└─ js/index-new.js         # Logic for messenger (text ↔ binary, localStorage)


🔹 Usage

Messenger:

Open index-new.html in a modern web browser.
Enter a message in User 1 or User 2 text area.
Click Send.
The message appears in the other user’s inbox in binary.
Click a message to toggle between binary and original text.
Messages are stored automatically in localStorage.

Legacy Converter:

Open index-old.html.
Enter a decimal number.
Click Convert.
The binary value is displayed with a step-by-step call stack animation.


🔹 Key Functions

Messenger (index-new.js):

messengeTransform(text)    // Converts text to binary
binaryToText(text)         // Converts binary back to text
renderText(inbox, text, original) // Displays messages in inbox

Legacy Converter (index-old.js):

decimalToBinary(num)       // Recursively converts decimal number to binary
showAnimation()            // Animates call stack of conversion


🔹 CSS & Styling Highlights
Dark cyberpunk theme with neon green highlights.
Monospace fonts (Share Tech Mono and VT323) for retro tech look.
Scanline effect on message panels for a terminal feel.
Interactive hover states and click-to-decode messages.
Input fields and buttons with focus, hover, and active feedback.


🔹 Future Enhancements (Ideas)
Add configurable privacy locks for inbox access.
Auto-destruction of messages after a set time.
Different passwords for inbox sections (sent/received).
Include sending animations for added secrecy.
Port to Dart / Flutter for a mobile version with enhanced privacy features.
Explore additional encoding schemes for more secure messaging.


🔹 Comparison & Notes
Old Project: Simple decimal-to-binary conversion with call stack animation.
New Project: Full messenger prototype with text-to-binary conversion, message history, and interactivity.
Shows the evolution of your coding skills and project complexity.


🔹 Disclaimer

This app is not fully secure. Binary messages can be decoded if someone accesses localStorage.
The project is primarily educational and experimental, focusing on the feeling of privacy rather than absolute security.
