(function () {
  "use strict";

  const table = (headers, rows) => `<table class="comparison"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const concepts = items => `<div class="concept-grid">${items.map(([name, text]) => `<div class="concept-card"><h3>${name}</h3><p>${text}</p></div>`).join("")}</div>`;
  const steps = items => `<ol class="step-list">${items.map(item => `<li>${item}</li>`).join("")}</ol>`;
  const list = items => `<ul class="plain-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;

  window.COURSE_LECTURES = [
    {
      id: 1,
      title: "Introduction to Game Development",
      subtitle: "From an idea and game loop to Unity, sprites, input, coordinates, and playable physics.",
      summary: "Understand how a game moves through its life cycle, how every frame is produced, and how Unity represents objects, input, animation, and physics.",
      image: "assets/diagrams/lecture-1-lifecycle.svg",
      imageAlt: "Circular game development life cycle from idea through post-release support",
      objectives: [
        "Explain every stage of the game development life cycle and the role of a Game Design Document.",
        "Trace input, state updates, physics, collision, rendering, and audio through a game loop.",
        "Recognize the components of a game and the historical technologies that shaped modern development.",
        "Import sprites, describe animation systems, read 3D coordinates, and identify Unity Editor windows.",
        "Configure a Rigidbody and Collider for controlled gameplay physics."
      ],
      sections: [
        {
          title: "Game Development Life Cycle",
          definition: "The game development life cycle is the organized path used to turn an idea into a released product and then support it after launch.",
          html: `<p>A life cycle reduces risk. It gives a team checkpoints for deciding what to build, what to test, and whether the idea is still worth its cost. Small student games use the same stages as commercial games, but with fewer people and shorter documents.</p>
          ${concepts([
            ["Idea generation", "Identify a player fantasy or problem: for example, escaping a maze whose walls change every minute."],
            ["Concept development", "Define audience, platform, genre, core loop, unique feature, constraints, and success criteria."],
            ["Game design", "Specify rules, goals, controls, mechanics, levels, progression, feedback, and user experience."],
            ["Pre-production", "Choose tools, assign roles, estimate scope, plan milestones, and prove risky technical decisions."],
            ["Prototyping", "Build the cheapest playable experiment that answers a design question; temporary art is acceptable."],
            ["Production", "Create final systems, levels, assets, sound, UI, and content through repeated playable builds."],
            ["Testing and quality assurance", "Find defects, measure balance and usability, reproduce problems, verify fixes, and protect performance."],
            ["Deployment and publishing", "Prepare platform builds, store material, age ratings, release configuration, and distribution."],
            ["Maintenance and updates", "Use player feedback and telemetry to fix issues, rebalance content, improve compatibility, and add value."],
            ["Post-release support", "Operate servers and communities, publish patch notes, respond to serious issues, and plan end-of-life support."]
          ])}
          <h3>Documentation and the Game Design Document</h3><p>Documentation preserves decisions that would otherwise live only in conversations. A <strong>Game Design Document (GDD)</strong> is a living reference for the vision, player experience, mechanics, controls, content, interface, art direction, audio direction, technical needs, and production scope. It should change when playtesting disproves an assumption. A concise, current GDD is more useful than a huge document nobody reads.</p>
          ${steps(["Write a one-sentence player fantasy and target audience.", "Describe the core loop and win/lose conditions.", "List required systems and content; separate must-have from optional.", "Prototype the highest-risk mechanic.", "Playtest with observable questions, record evidence, and revise the GDD.", "Produce in small milestones, test each build, then prepare and support the release."])}
          <div class="classroom-note"><h3>Example</h3><p>For a two-minute space-survival game, the prototype proves steering and asteroid avoidance before artists produce ships. In real life, this resembles designing a building: requirements and structural tests come before decoration.</p></div>`
        },
        {
          title: "The Game Loop",
          definition: "The game loop is the repeating sequence that reads player intent, changes the simulation, produces feedback, and completes a frame.",
          html: `<p>After initialization loads configuration, assets, the starting scene, and save data, the loop repeats until the game exits. A typical frame processes <strong>input → gameplay update → physics → collision → rendering → audio → frame completion</strong>. Rendering presents the newest state; audio processing schedules sounds and music; frame completion displays or queues the frame and measures elapsed time.</p>
          ${table(["Timing term", "Meaning", "Unity use"], [
            ["Frame rate / FPS", "Frames completed per second. 60 FPS gives about 16.67 ms per frame.", "Monitor performance in the Game view and Profiler."],
            ["Delta time", "Seconds since the previous rendered frame; makes movement independent of FPS.", "Multiply per-second movement by Time.deltaTime in Update."],
            ["Variable time step", "Update length changes with rendering workload; responsive for input and visual logic.", "Update runs once per rendered frame."],
            ["Fixed time step", "Physics advances in consistent increments for stable force and collision calculations.", "FixedUpdate runs on the physics schedule; use Rigidbody operations here."]
          ])}
          <p><strong>Update versus FixedUpdate:</strong> read controls and update non-physics presentation in <code>Update</code>. Apply forces or velocity to a Rigidbody in <code>FixedUpdate</code>. Store input in Update if a brief button press must be used by the next physics step.</p>
          <div class="mistake-note"><h3>Common mistake</h3><p>Moving an object by a fixed distance every Update makes it faster on a high-FPS computer. Use units per second multiplied by delta time, or use Rigidbody motion in FixedUpdate.</p></div>`
        },
        {
          title: "Brief History and Changing Technology",
          definition: "Game-development history is a sequence of changing hardware limits, interaction methods, audiences, and production tools—not only a list of release dates.",
          html: `${concepts([
            ["Early computer games", "Research systems used text, oscilloscopes, and scarce processing; programmers created both rules and presentation."],
            ["Arcades", "Dedicated cabinets made immediate controls, short sessions, difficulty curves, and high-score competition commercially important."],
            ["Home consoles", "Standard hardware and cartridges/discs moved play into homes and encouraged controller-focused design and platform publishing."],
            ["Personal computers", "Keyboard, mouse, flexible storage, networking, and user modification supported strategy, simulation, shooters, and mod communities."],
            ["2D to 3D", "Sprites and tile maps dominated early production; polygon hardware, texture mapping, depth buffers, and 3D cameras created navigable spaces."],
            ["Online multiplayer", "Networks introduced authoritative servers, synchronization, latency handling, matchmaking, live operations, and social design."],
            ["Mobile", "Touch screens, sensors, app stores, varied devices, short sessions, and energy limits changed control and optimization priorities."],
            ["Virtual reality and augmented reality", "Virtual reality uses tracked immersive displays; augmented reality combines digital content with the physical surroundings. Both demand low latency, comfort, physical scale, and spatial interaction."],
            ["Modern engines", "Unity and Unreal package rendering, physics, animation, audio, editing, profiling, and deployment so small teams can build across platforms."],
            ["Indie development", "Digital distribution, accessible engines, asset stores, crowdfunding, and communities allow small teams to serve focused audiences."]
          ])}<p>The main change is abstraction: developers moved from controlling individual bytes and scan lines toward assembling reusable components, shaders, services, and visual tools. The tradeoff is that modern teams must understand complex engine behavior and platform ecosystems.</p>`
        },
        {
          title: "Basic Components of a Game",
          definition: "A game is a rule-driven interactive system in which a player pursues goals through actions and receives feedback from a represented world.",
          html: `${concepts([
            ["Player, rules, goals", "The player makes choices; rules define legal actions and consequences; goals provide direction and completion."],
            ["World, levels, challenges", "The world provides context, levels organize progression, and challenges test skill, strategy, timing, or understanding."],
            ["Scoring and UI", "Scores measure selected performance; UI communicates status, choices, objectives, warnings, menus, and accessibility options."],
            ["Sound and music", "Sound confirms actions and spatial events; music shapes pace, emotion, identity, and anticipation."],
            ["AI and physics", "AI selects behavior for non-player agents; physics models movement, forces, constraints, collision, and triggers."],
            ["Input and camera", "The input system converts device signals into game actions; the camera determines what the player can perceive."],
            ["GameObjects and scripts", "GameObjects are scene entities; components and scripts give them data and behavior."],
            ["Assets", "Meshes, sprites, textures, materials, animation, audio, fonts, and prefabs form the reusable production content."]
          ])}<p>In a platform game, the player object uses input and physics, the camera follows, level colliders define valid space, collectibles update scoring and UI, enemies use AI, and sound/animation communicate every result. Removing one component changes the experience, not just the implementation.</p>`
        },
        {
          title: "Sprites and Animation",
          definition: "A sprite is a 2D image rendered as a scene or interface element; animation creates the perception of change by displaying poses or values over time.",
          html: `<h3>Sprite vocabulary and Unity import</h3><p>A <strong>sprite sheet</strong> packs multiple images into one texture. Each cut region is a <strong>sprite frame</strong>. Character sprites represent actors, background sprites construct scenery, and UI sprites form icons, panels, and controls. The Sprite Renderer draws a scene sprite using sorting layers, order, color, flip, and material settings.</p>
          ${table(["Setting", "Purpose", "Practical choice"], [
            ["Texture Type", "Tells Unity how the file will be used.", "Select Sprite (2D and UI)."],
            ["Sprite Mode", "Single image or multiple frames.", "Use Multiple for a sprite sheet and open Sprite Editor."],
            ["Pixels Per Unit", "Maps source pixels to one Unity world unit.", "Keep one consistent value, such as 100, for compatible scale."],
            ["Filter / Compression", "Controls pixel smoothing and memory/quality.", "Point filtering for crisp pixel art; appropriate compression per platform."],
            ["Pivot", "Point used for position, rotation, scale, and alignment.", "Feet-center for characters often prevents visual sliding."]
          ])}
          <h3>Animation approaches</h3>${list([
            "<strong>Frame-by-frame / sprite animation:</strong> display a sequence of drawn frames; expressive but asset-intensive.",
            "<strong>Keyframe animation:</strong> store important property values and interpolate between them.",
            "<strong>3D animation:</strong> animate a rigged skeleton, blend clips, or animate object transforms and material values.",
            "<strong>Animation clips:</strong> reusable time-based motion; an Animator Controller organizes states and transitions.",
            "<strong>States and transitions:</strong> Idle, Walk, Jump, and Attack change using parameters and conditions.",
            "<strong>Loop and speed:</strong> looping repeats cycles; playback speed changes duration and must remain synchronized with gameplay."
          ])}<div class="unity-note"><h3>Unity workflow</h3><p>Import the sheet → set Sprite Mode to Multiple → slice frames in Sprite Editor → drag selected frames into the Scene → save the generated Animation Clip and Animator Controller → tune Samples, Loop Time, and transition conditions.</p></div>`
        },
        {
          title: "Coordinates and Input for 3D Games",
          definition: "A coordinate system represents location and direction with axes; an input system maps physical device signals to meaningful game actions.",
          html: `${table(["Space", "Meaning", "Example"], [
            ["World coordinates", "Position relative to the scene origin.", "A checkpoint remains at world (12, 0, -5)."],
            ["Local coordinates", "Position/direction relative to a parent object.", "A weapon stays 0.3 units to the camera's right."],
            ["Screen coordinates", "Pixel position on the display, commonly starting at a screen corner.", "Convert a mouse position into a ray."],
            ["Unity axes", "+X right, +Y up, +Z forward in Transform space.", "Vector3.forward is (0,0,1)."],
            ["Left-handed and right-handed systems", "Two axis/rotation conventions. The distinction affects cross products, winding, and positive rotation.", "Do not copy formulas from another engine without checking its handedness."]
          ])}<p>Keyboard input is precise and digital; mouse input provides relative pointing and view control; touch supports taps, drags, multi-touch, and gestures; controllers provide sticks, buttons, triggers, and vibration. Map devices to actions such as Move, Look, Jump, and Fire so gameplay code is not tied to one device. Movement input typically becomes a 2D vector, then the camera or player orientation converts it into a 3D direction.</p>
          <div class="classroom-note"><h3>Simple example</h3><p>Pressing W produces input (0, 1). A third-person controller multiplies camera-forward by 1 and camera-right by 0, removes unwanted vertical movement, normalizes the direction, and moves at speed × delta time.</p></div>`
        },
        {
          title: "Introduction to Unity",
          definition: "Unity is a real-time game engine and editor used to assemble scenes, program behavior, simulate systems, create content, and build for many platforms.",
          html: `${concepts([
            ["Unity Hub", "Installs Editor versions and modules, creates projects, manages templates, and opens projects with the correct version."],
            ["Scene and Game views", "Scene view is the editing workspace; Game view shows what active cameras render for the player."],
            ["Hierarchy and Inspector", "Hierarchy lists scene GameObjects and parent-child relationships; Inspector edits components and serialized fields."],
            ["Project window and Assets", "The Project window shows imported files under Assets; folders should separate scripts, scenes, prefabs, art, audio, and materials."],
            ["Console", "Displays logs, warnings, compiler errors, and stack traces. Fix the first compiler error before testing."],
            ["Packages", "Package Manager dependencies provide systems such as Input, Cinemachine, rendering pipelines, or test tools."],
            ["GameObjects and Components", "A GameObject is a container with a Transform; components add rendering, physics, audio, animation, or custom scripts."],
            ["Prefabs, Scenes, Scripts", "Prefabs store reusable configured objects; scenes store world arrangements; C# scripts define reusable behavior."]
          ])}${steps(["Open Unity Hub, install a supported Editor and platform module.", "Create a project from an appropriate 2D or 3D template and choose a clear local folder.", "In Assets, create Scenes, Scripts, Prefabs, Art, Audio, and Materials folders.", "Save the current scene with File → Save As before building content.", "Create GameObjects, add components in Inspector, and attach scripts by dragging them onto objects.", "Press Play to run the scene; stop Play mode before expecting Inspector experiments to persist."])}
          <div class="mistake-note"><h3>Common mistake</h3><p>Changes made during Play mode are normally reverted. Use Play mode for experiments, record useful values, stop, and then apply them in Edit mode.</p></div>`
        },
        {
          title: "Introduction to Game Physics",
          definition: "Game physics is a controlled simulation of movement, forces, contact, and spatial events designed to support readable gameplay.",
          html: `${concepts([
            ["Rigidbody", "Stores mass, velocity, drag, gravity use, constraints, and simulation type for a moving body."],
            ["Collider / Trigger", "A collider defines contact shape. A trigger reports overlap without producing a physical blocking response."],
            ["Velocity and acceleration", "Velocity is change of position per second; acceleration is change of velocity per second."],
            ["Forces and torque", "Force changes linear motion; torque changes rotational motion. Mass affects the resulting acceleration."],
            ["Friction, drag, bounce", "Friction resists surface sliding, drag resists motion through a medium, and bounciness controls rebound in a Physics Material."],
            ["Gravity", "A continuous acceleration, commonly downward, that can be scaled or replaced for the intended game."],
            ["FixedUpdate", "The stable physics-step callback for Rigidbody forces and motion commands."],
            ["Gameplay physics", "Exaggerated jumps, forgiving collision, and capped speeds may feel better than physically exact behavior."]
          ])}<p>A falling ball accelerates under gravity, contacts the floor collider, and receives a collision response. A bouncy Physics Material returns part of its vertical velocity. In a real game, designers may cap the bounce so the object remains controllable.</p>`
        }
      ],
      demo: { type: "lifecycle", title: "Foundations Simulation Lab", description: "Step through the development life cycle and game loop, then inspect sprite frames, 3D axes, and falling/bouncing physics." },
      codes: [{
        name: "PhysicsPlayerMover.cs",
        purpose: "Reads movement input every rendered frame and applies stable Rigidbody motion during physics updates.",
        code: String.raw`using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class PhysicsPlayerMover : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 6f;
    [SerializeField] private float jumpForce = 5f;
    [SerializeField] private Transform groundCheck;
    [SerializeField] private float groundRadius = 0.2f;
    [SerializeField] private LayerMask groundLayer;

    private Rigidbody body;
    private Vector2 moveInput;
    private bool jumpRequested;

    private void Awake()
    {
        body = GetComponent<Rigidbody>();
        body.freezeRotation = true;
    }

    private void Update()
    {
        moveInput = new Vector2(Input.GetAxisRaw("Horizontal"),
                                Input.GetAxisRaw("Vertical"));
        moveInput = Vector2.ClampMagnitude(moveInput, 1f);

        if (Input.GetButtonDown("Jump"))
            jumpRequested = true;
    }

    private void FixedUpdate()
    {
        Vector3 velocity = body.velocity;
        velocity.x = moveInput.x * moveSpeed;
        velocity.z = moveInput.y * moveSpeed;
        body.velocity = velocity;

        bool grounded = Physics.CheckSphere(
            groundCheck.position, groundRadius, groundLayer);

        if (jumpRequested && grounded)
            body.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);

        jumpRequested = false;
    }
}`,
        setup: "Create a capsule named Player, add a Rigidbody, add this script, create an empty child at the feet named GroundCheck, and create a floor with a Collider on a Ground layer.",
        inspector: "Set Ground Check to the child Transform, Ground Layer to Ground, Move Speed to 6, and Jump Force to 5. Keep Rigidbody Use Gravity enabled.",
        test: "Press Play, use WASD or arrow keys, and press Space. Movement should remain similar at different frame rates and jumping should work only near the floor.",
        errors: "If the player never jumps, verify the floor layer and GroundCheck position. If it falls through, both objects need suitable 3D Colliders. If Input calls fail, enable the legacy Input Manager or adapt the script to the Input System package."
      }],
      takeaways: ["A prototype answers a question before production becomes expensive.", "The GDD is a living decision record, not a fixed contract.", "Update follows rendering; FixedUpdate follows physics timing.", "Sprites need consistent import scale and animation organization.", "Unity behavior emerges from GameObjects plus components.", "Good game physics prioritizes readable and controllable play."],
      review: ["Why should the riskiest mechanic be prototyped during pre-production?", "Place input, physics, collision, rendering, and audio in a logical frame order.", "When should Unity code use Time.deltaTime?", "Compare a sprite sheet with an Animation Clip.", "Explain local, world, and screen coordinates.", "Why might gameplay physics intentionally differ from real physics?"],
      activity: "In teams, write a one-page GDD for a 60-second game. Build a Unity scene with a Rigidbody player, floor, obstacle, and collectible. Record the core loop, intended frame-dependent behavior, import settings, and two observations from a peer playtest."
    },
    {
      id: 4,
      title: "Object Collision, Environments, Particle Systems and First Game",
      subtitle: "Detect and respond to contact, construct readable worlds, create particles, and assemble a complete beginner game.",
      summary: "Use academically correct collision terminology, build environment systems, configure particles, and prepare PC and mobile builds.",
      image: "assets/diagrams/lecture-4-collision.svg",
      imageAlt: "Two game objects colliding with contact normal and particle burst",
      objectives: ["Compare collider shapes, Rigidbody body types, triggers, callbacks, layers, and detection modes.", "Plan and optimize an environment using geometry, materials, lighting, props, LOD, and occlusion.", "Configure the core modules of a particle system.", "Assemble movement, collectibles, obstacles, scoring, UI, sound, game over, and restart into a small game.", "Prepare and test builds for Windows and Android/mobile constraints."],
      sections: [
        { title: "Object Collision", definition: "Collision is the detection of contact or overlap between spatial shapes and, when appropriate, the calculation of a response that prevents penetration or changes motion.", html: `<p>The correct academic term is <strong>Object Collision</strong>, not “object collusion.” Collision detection answers whether and where shapes meet; collision response applies separation, impulses, friction, bounce, damage, sound, or gameplay rules.</p>${table(["Collider/body", "Best use", "Important note"], [
          ["Box Collider", "Crates, walls, rectangular props", "Cheap and stable; approximate complex objects with several boxes."],
          ["Sphere Collider", "Balls, pickups, radial checks", "Fast and rotation-independent."],
          ["Capsule Collider", "Characters and rounded vertical objects", "Slides over edges better than a box."],
          ["Mesh Collider", "Detailed static environment", "Expensive; non-convex mesh colliders should not be dynamic bodies."],
          ["2D Colliders", "2D physics scenes", "Use 2D Rigidbody and OnCollisionEnter2D; 2D and 3D physics do not interact."],
          ["Static", "Collider with no Rigidbody", "World geometry that should not move."],
          ["Dynamic Rigidbody", "Physics-driven moving object", "Affected by forces, gravity, contacts, and constraints."],
          ["Kinematic Rigidbody", "Script/animation-driven body", "Can report contacts but is not pushed like a dynamic body."]
        ])}<h3>Collision and trigger messages</h3><p><code>OnCollisionEnter</code> runs on first contact, <code>OnCollisionStay</code> while contact continues, and <code>OnCollisionExit</code> when it ends. <code>OnTriggerEnter</code> and related trigger callbacks report overlap when a Collider has Is Trigger enabled. At least one participant normally needs a Rigidbody for physics messages.</p>${concepts([
          ["Layers and layer collision matrix", "Assign objects to layers and disable irrelevant layer collision pairs in Project Settings → Physics to save work and prevent unwanted contact."],
          ["Physics Materials", "Combine friction and bounciness values on colliders to control surface response."],
          ["Discrete detection", "Checks positions at physics steps; efficient, but very fast small objects can tunnel."],
          ["Continuous detection", "Sweeps motion between steps for selected bodies; safer for fast objects but more expensive."],
          ["Collision response", "Use contact points and normals for impacts; do not repeatedly apply enter-only damage during Stay."],
          ["Collider fit", "Choose the simplest shape that supports gameplay; visual accuracy is not always collision quality."]
        ])}` },
        { title: "Environments and Drawing the World", definition: "A game environment is the designed spatial context containing level geometry, surfaces, lighting, boundaries, props, atmosphere, and routes for play.", html: `${concepts([
          ["Background and foreground", "Layer visual information to create depth while protecting gameplay readability."],
          ["Level geometry", "Floors, walls, terrain, platforms, doors, and boundaries establish navigable space."],
          ["Materials and textures", "Communicate surface type, scale, wear, affordance, and regional identity."],
          ["Lighting and skyboxes", "Establish time, mood, depth, navigation cues, and the distant world."],
          ["Props and assets", "Furniture, vegetation, signs, debris, and landmarks make space believable and guide attention."],
          ["Scene composition", "Use focal points, contrast, silhouettes, lines, landmarks, and controlled clutter."],
          ["Rendering", "Cameras, render pipeline, shaders, shadows, post-processing, and draw order turn scene data into images."],
          ["Boundaries", "Physical walls, terrain, hazards, fog, or narrative barriers keep players in valid areas."]
        ])}<h3>Optimization</h3><p><strong>Level of Detail (LOD)</strong> replaces distant models with simpler versions. <strong>Occlusion culling</strong> avoids drawing objects hidden behind solid occluders. Frustum culling rejects objects outside the camera. Combine these with sensible material counts, baked lighting, optimized meshes, and profiling on the target device. Optimization should preserve the shapes and cues needed for play.</p>` },
        { title: "Particle Systems", definition: "A particle system creates many short-lived visual elements from reusable rules instead of animating each element individually.", html: `${table(["Setting", "Question it answers", "Example"], [
          ["Emitter / shape", "Where and in what volume are particles born?", "Cone for fire, box for rain, sphere for explosion."],
          ["Particle lifetime", "How long does each particle exist?", "Smoke lives longer than a spark."],
          ["Speed / gravity", "How does it travel?", "Debris falls; flame rises."],
          ["Size / color", "How does appearance change?", "Smoke grows and fades from gray to transparent."],
          ["Emission rate / burst", "How many and when?", "Continuous rain versus one explosion burst."],
          ["Noise", "How irregular is motion?", "Turbulent fire and smoke."],
          ["Collision", "Do particles react to surfaces?", "Sparks bounce on the floor."],
          ["Trails / material", "Do particles leave paths and how are they rendered?", "Magic streaks with additive material."]
        ])}<p>Common uses include fire, smoke, rain, snow, dust, impacts, spells, water spray, debris, and UI celebration. Start with low emission and short lifetime, then increase only while profiling; maximum active particles is approximately emission rate × lifetime plus bursts.</p>` },
        { title: "Developing the First Complete Game", definition: "A complete game is a small playable loop with a start, meaningful interaction, feedback, win or lose state, and reliable restart—not merely a controllable object.", html: `<h3>Example: Collect and Escape</h3><p>The player moves through a compact arena, collects five energy cells, avoids moving hazards, and reaches the exit. The camera follows, UI shows score and state, collision blocks walls, triggers collect cells or cause damage, and sound confirms actions.</p>${steps([
          "Write the concept, goal, controls, win condition, lose condition, and smallest asset list.",
          "Block out the environment with primitives; add floor/wall colliders and readable boundaries.",
          "Create a player with Rigidbody or CharacterController movement and a follow camera.",
          "Create a collectible prefab with trigger, visible renderer, rotation, and pickup sound.",
          "Create obstacle prefabs; separate collision damage from visual animation.",
          "Add a Game Manager for score, health/state, win/lose decisions, UI, and restart.",
          "Add Audio Sources for pickup, hit, music, and results; keep levels balanced.",
          "Test start, repeated pickups, wall contact, loss, win, restart, frame rate, and missing references."
        ])}<div class="unity-note"><h3>Testing checklist</h3><p>Can the player understand the goal without explanation? Can a collectible count twice? Can the player escape the level? Does the game recover after restart? Are UI values correct after every state change? Test a clean build, not only Play mode.</p></div>` },
        { title: "Building for PC", definition: "A PC build packages scenes, managed code, engine runtime, settings, and data into a desktop application.", html: `${steps([
          "Open File → Build Profiles/Build Settings and select Windows, Mac, Linux; choose Windows for a Windows executable.",
          "Add required scenes and put the startup scene first. Remove test scenes not meant for release.",
          "Open Player Settings; set product/company name, icon, version, default resolution, full-screen mode, rendering, and input options.",
          "Select architecture and development options. Use a Development Build only for testing/profiling, not final submission.",
          "Build into an empty named folder. Keep the .exe and its generated data folder together.",
          "Run on another machine if possible; test first launch, resolution changes, controls, saved data, audio, and quitting."
        ])}<p>A successful Editor play test does not guarantee a successful build. Scene inclusion, file paths, platform shaders, permissions, and quality settings can differ.</p>` },
        { title: "Building for Mobile Phones", definition: "A mobile build adapts the game to touch input, varied screens, limited heat/power, platform packaging, and device permissions.", html: `${table(["Area", "PC", "Mobile / Android"], [
          ["Input", "Keyboard, mouse, controller", "Touch, gestures, on-screen controls, sensors"],
          ["Screen", "Often landscape and stable window", "Many aspect ratios, notches, rotation, safe areas"],
          ["Performance", "Larger power and cooling budget", "Tight CPU/GPU/memory/battery and thermal limits"],
          ["Packaging", ".exe plus data", "APK for direct install/testing; Android App Bundle (AAB), an application bundle, commonly for store delivery"],
          ["Testing", "Desktop configurations", "Real devices across performance tiers and OS versions"]
        ])}${steps(["Install Android Build Support, SDK, NDK, and OpenJDK through Unity Hub.", "Switch the build target to Android and allow assets to reimport.", "Set package identifier, orientation, minimum/target API, architecture, icons, signing, and permissions.", "Replace keyboard-only actions with touch controls and respect UI safe areas.", "Reduce shader, particles, texture sizes, overdraw, lights, physics frequency, and allocations based on profiling.", "Connect a device with developer options/USB debugging, build and run, then test touch, lifecycle pause/resume, heat, battery, and memory."])} ` }
      ],
      demo: { type: "collision", title: "Collision Detection Lab", description: "Run a moving-body simulation, switch detection mode, inspect contacts, and trigger a particle burst." },
      codes: [
        { name: "Collectible.cs", purpose: "Turns a collectible into a single-use trigger and reports its value to the game manager.", code: String.raw`using UnityEngine;

[RequireComponent(typeof(Collider))]
public class Collectible : MonoBehaviour
{
    [SerializeField] private int value = 1;
    [SerializeField] private AudioClip pickupSound;
    private bool collected;

    private void Reset()
    {
        GetComponent<Collider>().isTrigger = true;
    }

    private void Update()
    {
        transform.Rotate(0f, 90f * Time.deltaTime, 0f, Space.World);
    }

    private void OnTriggerEnter(Collider other)
    {
        if (collected || !other.CompareTag("Player")) return;
        collected = true;
        CollectibleGameManager.Instance.AddScore(value);
        if (pickupSound != null)
            AudioSource.PlayClipAtPoint(pickupSound, transform.position);
        gameObject.SetActive(false);
    }
}`, setup: "Create a collectible object with a visible mesh and Collider, attach the script, enable Is Trigger, and save it as a prefab. Tag the player Player.", inspector: "Set Value and optionally Pickup Sound. A Rigidbody on the player ensures trigger messages.", test: "Enter the trigger once and verify score changes once, sound plays, and the object disappears.", errors: "If the callback never runs, check Collider components, Is Trigger, player tag, and that one participant has a Rigidbody." },
        { name: "CollectibleGameManager.cs", purpose: "Tracks score, shows status, declares victory, and restarts the current scene.", code: String.raw`using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;

public class CollectibleGameManager : MonoBehaviour
{
    public static CollectibleGameManager Instance { get; private set; }

    [SerializeField] private int targetScore = 5;
    [SerializeField] private TMP_Text scoreText;
    [SerializeField] private TMP_Text messageText;
    private int score;

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
    }

    private void Start()
    {
        messageText.text = "Collect every energy cell";
        RefreshUI();
    }

    public void AddScore(int amount)
    {
        score += amount;
        RefreshUI();
        if (score >= targetScore)
        {
            messageText.text = "You win! Press R to restart.";
            Time.timeScale = 0f;
        }
    }

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.R)) Restart();
    }

    public void Restart()
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
    }

    private void RefreshUI()
    {
        scoreText.text = $"Cells: {score} / {targetScore}";
    }
}`, setup: "Install TextMeshPro essentials, create a GameManager object, attach this script, and create score/message TMP text objects on a Canvas. Add the scene to Build Settings.", inspector: "Assign both TMP text fields and set Target Score equal to the total collectible values.", test: "Collect all items, confirm victory pauses the scene, then press R and confirm a clean score and active collectibles.", errors: "A null reference means a text field is unassigned. If restart fails, add the scene to Build Settings. Always restore Time.timeScale before loading." }
      ],
      takeaways: ["Collision detection and collision response are separate decisions.", "Simple colliders are usually more stable and efficient.", "Layers prevent both unwanted contact and wasted work.", "Environment art must preserve navigation and gameplay readability.", "A complete small game needs state, feedback, and restart.", "A target-device build is part of testing, not a final afterthought."],
      review: ["When is a trigger better than a collision?", "Compare discrete and continuous collision detection.", "Why should visual mesh detail differ from collider detail?", "How do LOD and occlusion culling differ?", "Estimate active particles from rate and lifetime.", "List three changes required when moving a PC game to mobile."],
      activity: "Build Collect and Escape with five pickups, two obstacle types, score UI, sound, win/lose states, and restart. Produce one Windows build and a mobile-control mockup. Document collider choices, layers, particle settings, and five test cases with results."
    },
    {
      id: 5,
      title: "Lighting and Visual Effects",
      subtitle: "Shape mood, depth, readability, and motion with lights, particles, fire, smoke, water, and atmospheric effects.",
      summary: "Compare Unity lighting modes and build controllable particle-based effects while protecting performance.",
      image: "assets/diagrams/lecture-5-lighting.svg",
      imageAlt: "A scene lit by directional point and spot lights with fire smoke and water effects",
      objectives: ["Select directional, point, spot, and area lights for appropriate tasks.", "Compare realtime, baked, and mixed lighting plus probes, lightmaps, and global illumination.", "Configure every major Unity Particle System module.", "Construct layered fire, smoke, water, weather, explosion, and magic effects.", "Profile lighting, transparency, particles, shadows, and overdraw."],
      sections: [
        { title: "Lighting Fundamentals", definition: "Lighting is the controlled simulation and artistic placement of illumination used to reveal form, direct attention, communicate time and mood, and support gameplay.", html: `${table(["Light", "Behavior", "Common use"], [
          ["Directional", "Parallel rays with no position falloff.", "Sun or moon across a large scene."],
          ["Point", "Emits in all directions from one position with range.", "Lamp, torch glow, explosion."],
          ["Spot", "Emits within a cone from a position and direction.", "Flashlight, stage light, detection cone."],
          ["Area", "Emits from a surface for broad soft illumination.", "Windows and studio lights, often baked depending on pipeline."]
        ])}${concepts([
          ["Intensity, color, range", "Control brightness, spectral mood, and influence volume. Use contrast deliberately."],
          ["Hard / soft shadows", "Hard edges imply a small source; soft edges imply a broad source but cost more samples."],
          ["Ambient lighting", "Provides baseline illumination for surfaces not reached by direct lights."],
          ["Global illumination", "Models indirect bounced light so nearby surfaces influence each other."],
          ["Lightmaps", "Precomputed lighting stored in textures for static geometry."],
          ["Light probes", "Sample baked lighting so moving objects blend with the environment."],
          ["Reflection probes", "Capture surrounding appearance for reflective materials."],
          ["Performance", "Shadowed realtime lights, large ranges, high-resolution maps, and overlapping pixel lights are expensive."]
        ])}${table(["Mode", "Advantage", "Limitation"], [
          ["Realtime", "Responds to moving lights and objects.", "Costs CPU/GPU each frame; many shadow casters are expensive."],
          ["Baked", "Rich static lighting at low runtime cost.", "Does not respond directly to moving geometry; requires bake time/storage."],
          ["Mixed", "Combines baked indirect/static data with selected realtime response.", "More configuration complexity and pipeline-specific behavior."]
        ])}` },
        { title: "Unity Particle System Modules", definition: "A Particle System module is a focused group of rules controlling birth, motion, appearance, interaction, or rendering over each particle's lifetime.", html: `${concepts([
          ["Main", "Duration, looping, start lifetime/speed/size/rotation/color, gravity, simulation space, scaling, and max particles."],
          ["Emission", "Particles per second or distance plus timed bursts."],
          ["Shape", "Emitter volume, direction, radius, angle, edge, mesh, or texture distribution."],
          ["Velocity over Lifetime", "Adds controlled linear/orbital/radial motion after birth."],
          ["Color over Lifetime", "Uses gradients for heat change and fade-out."],
          ["Size over Lifetime", "Makes flames taper, smoke expand, or sparks shrink."],
          ["Rotation over Lifetime", "Adds tumbling variation to debris and smoke cards."],
          ["Noise", "Creates turbulent, organic deviation with strength, frequency, and scrolling."],
          ["Collision", "Tests particles against world planes or colliders and controls bounce/dampen/lifetime loss."],
          ["Sub-emitters", "Spawn another system on birth, collision, death, trigger, or manual events."],
          ["Trails", "Generate ribbons behind selected particles."],
          ["Renderer", "Select material, alignment, render mode, sorting, mesh, and shadow behavior."]
        ])}<p>Start with the Main, Emission, Shape, and Renderer modules. Add one module at a time and state what learning or visual problem it solves. Keep simulation space intentional: Local particles follow the emitter; World particles remain behind after emission.</p>` },
        { title: "Creating Fire", definition: "A fire effect is a layered illusion of hot rising emission, irregular shape, light, sparks, and cooler smoke.", html: `${steps(["Use a cone or small volume emitter at the fuel source.", "Choose short lifetime, upward start speed, and a small-to-medium start size with randomness.", "Use Color over Lifetime from bright yellow/white through orange/red to transparent.", "Use Size over Lifetime to widen briefly then taper; add Noise for flicker and turbulence.", "Use a soft additive or alpha-blended flame material with a suitable texture.", "Add a low-range point light and animate its intensity subtly; do not create a light per particle.", "Create separate spark and smoke systems so their materials and lifetimes can be tuned independently."])}<p>Glow may come from emissive materials and bloom in the render pipeline. Emission, light, and smoke must agree about the fire's scale. Too much white, uniform motion, or identical particles makes the effect look like a fountain.</p>` },
        { title: "Creating Smoke", definition: "Smoke is a translucent volume suggested by expanding, rotating image cards that drift, vary, and dissipate.", html: `<p>Use a soft smoke texture with alpha transparency. Start particles relatively small, move them slowly upward, and grow them over lifetime. A gradient can move from dark gray to lighter gray while alpha fades to zero. Noise breaks straight columns; rotation randomness reduces repeated texture recognition.</p>${list(["Use fewer, larger particles before increasing count.", "Avoid many overlapping transparent layers because overdraw becomes expensive.", "Disable unnecessary collision, lights, and shadows.", "Use distance-based quality or stop distant systems.", "Match smoke direction to wind and the source's velocity."])}<div class="mistake-note"><h3>Common mistake</h3><p>Smoke that ends with visible circles has not faded fully. Ensure the alpha gradient reaches zero before the particle dies and vary size, rotation, and lifetime.</p></div>` },
        { title: "Water", definition: "Real-time water is usually a layered surface approximation combining geometry, material motion, normal detail, transparency, reflections, refraction, and supporting particles.", html: `${concepts([
          ["Water plane/material", "A plane or mesh uses a transparent or specialized water shader."],
          ["Transparency and depth", "Color and opacity often depend on depth; sorting must be tested around other transparent objects."],
          ["Reflection", "Reflection probes, screen-space reflections, or planar reflection approximate the environment."],
          ["Refraction", "Distorts the scene viewed through water; subtle use communicates density."],
          ["Normal maps", "Scrolling normal textures create small moving surface detail without changing geometry."],
          ["Waves", "Vertex displacement, Gerstner waves, or simulation changes the surface at larger scales."],
          ["Waterfalls", "Flowing mesh/material forms the body; mist, streaks, foam, and splash particles sell impact."],
          ["Splashes", "Short bursts, droplets, rings, decals, and sound respond at contact points."]
        ])}<p>Full fluid simulation is rarely necessary for ordinary game water. Choose the cheapest model that supports interaction and viewing distance. Transparent shaders, reflections, and high tessellation must be profiled.</p>` },
        { title: "Other Visual Effects", definition: "A visual effect combines timed graphics, light, material, motion, camera, and sound cues to communicate an event or environment state.", html: `${table(["Effect", "Key construction", "Gameplay purpose"], [
          ["Rain", "Streaks in a camera/player volume, ripples, splashes, wet surfaces.", "Weather, visibility, mood."],
          ["Snow", "Slow drifting flakes with varied depth and wind.", "Climate and movement atmosphere."],
          ["Dust", "Soft local particles triggered by footsteps, wheels, or impacts.", "Surface and motion feedback."],
          ["Sparks", "Bright fast particles, gravity, collision, short trails.", "Metal impact and electrical danger."],
          ["Explosion", "Flash, expanding fire/smoke, debris, shockwave, light, camera shake, sound.", "Damage event and scale."],
          ["Magic", "Authored shapes, gradients, trails, meshes, decals, and sub-emitters.", "Ability identity and timing."],
          ["Fog", "Distance/height density or volumes.", "Depth, atmosphere, visibility control."],
          ["Lightning", "Brief branching bolt, light pulse, delayed thunder.", "Storm danger and dramatic cue."]
        ])}<p>Effects should expose anticipation, active impact, and recovery phases. A beautiful effect that hides targets or misrepresents damage timing harms the game.</p>` }
      ],
      demo: { type: "lighting", title: "Lighting and Effects Lab", description: "Adjust light intensity and switch among fire, smoke, water, and general particles to inspect layered behavior." },
      codes: [{ name: "LightAndEffectsController.cs", purpose: "Lets a scene control a light and switch among fire, smoke, and water particle systems with keyboard input.", code: String.raw`using UnityEngine;

public class LightAndEffectsController : MonoBehaviour
{
    [SerializeField] private Light sceneLight;
    [SerializeField] private ParticleSystem fire;
    [SerializeField] private ParticleSystem smoke;
    [SerializeField] private ParticleSystem waterSplash;
    [SerializeField, Range(0f, 8f)] private float intensity = 2f;

    private void Start()
    {
        ApplyIntensity();
        ShowOnly(fire);
    }

    private void Update()
    {
        intensity = Mathf.Clamp(intensity + Input.mouseScrollDelta.y * 0.25f, 0f, 8f);
        ApplyIntensity();

        if (Input.GetKeyDown(KeyCode.Alpha1)) ShowOnly(fire);
        if (Input.GetKeyDown(KeyCode.Alpha2)) ShowOnly(smoke);
        if (Input.GetKeyDown(KeyCode.Alpha3)) ShowOnly(waterSplash);
        if (Input.GetKeyDown(KeyCode.Space)) EmitBurst();
    }

    private void ApplyIntensity()
    {
        if (sceneLight != null) sceneLight.intensity = intensity;
    }

    private void ShowOnly(ParticleSystem selected)
    {
        SetActive(fire, fire == selected);
        SetActive(smoke, smoke == selected);
        SetActive(waterSplash, waterSplash == selected);
    }

    private void SetActive(ParticleSystem system, bool active)
    {
        if (system == null) return;
        if (active) system.Play();
        else system.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
    }

    private void EmitBurst()
    {
        if (fire != null && fire.isPlaying) fire.Emit(20);
        if (smoke != null && smoke.isPlaying) smoke.Emit(10);
        if (waterSplash != null && waterSplash.isPlaying) waterSplash.Emit(30);
    }
}`, setup: "Create one Light and three differently configured Particle Systems. Add this script to an empty EffectsController object and assign all references.", inspector: "Set initial Intensity, assign the scene light, and drag Fire, Smoke, and WaterSplash systems into their fields.", test: "Scroll to change intensity, press 1–3 to switch systems, and Space to emit a burst. Watch active particle count in the Stats/Profiler.", errors: "If Stop clears unexpectedly, that is intentional here for clean comparison. Missing effects usually mean an unassigned system, disabled Renderer, unsuitable material, or a camera culling layer mismatch." }],
      takeaways: ["Lighting is a gameplay readability system as well as an art system.", "Realtime, baked, and mixed lighting exchange flexibility for runtime cost.", "Particle effects are layered modules with measurable active counts.", "Fire, smoke, and water require different materials and lifetime behavior.", "Transparent overdraw and shadowed lights are common performance risks.", "Effects must accurately communicate event timing and scale."],
      review: ["Choose a light for the sun, lamp, and flashlight.", "Compare light probes and reflection probes.", "Which particle modules make smoke expand and dissipate?", "Why should fire and smoke be separate systems?", "Name three water approximations.", "How would you optimize rain on a low-end phone?"],
      activity: "Light one small environment in realtime and baked versions. Build fire with smoke and sparks, plus one water or weather effect. Provide screenshots, particle-module values, a lighting comparison, and Profiler/Stats observations before and after one optimization."
    },
    {
      id: 6,
      title: "Terrains, Mountains, Landscapes and World Creation",
      subtitle: "Sculpt, texture, populate, and optimize terrain into readable forests, deserts, mountains, villages, islands, and tracks.",
      summary: "Use Unity Terrain heightmaps, layers, trees, details, placement variation, and world-building workflows.",
      image: "assets/diagrams/lecture-6-terrain.svg",
      imageAlt: "Layered terrain with mountains river trees rocks and painted textures",
      objectives: ["Configure terrain size, heightmap resolution, and sculpting tools.", "Shape mountains, hills, valleys, roads, rivers, and flat gameplay spaces at believable scale.", "Blend terrain layers with tiling, normal maps, and mask maps.", "Place trees, rocks, grass, buildings, roads, water, and props with controlled variation.", "Plan several environment types and optimize terrain for the target platform."],
      sections: [
        { title: "Unity Terrain System", definition: "A Unity Terrain is a specialized heightmap-based surface with tools for sculpting elevation, painting layers and details, placing trees, and rendering large outdoor ground efficiently.", html: `${concepts([
          ["Terrain size", "World width, length, and maximum height. Choose it from gameplay distances and player speed."],
          ["Heightmap", "A grid of elevation samples; brighter values represent higher ground."],
          ["Heightmap resolution", "Number of elevation samples. More detail costs memory and processing; it does not add caves or overhangs."],
          ["Raising terrain / lowering terrain", "Raise and lower brushes change height with size, opacity, falloff, and direction."],
          ["Smoothing terrain", "The Smooth tool averages abrupt height changes to remove spikes and connect forms."],
          ["Flatten / set height", "Creates consistent plateaus, roads, building pads, and water basins."],
          ["Terrain tools", "Paint Terrain includes elevation, holes, textures, trees, and details depending on Unity version/packages."],
          ["Resolution planning", "Set heightmap, control texture, base map, detail, and tree settings before heavy authoring when possible."]
        ])}<p>Terrain is excellent for outdoor surfaces but cannot represent vertical caves and true overhangs with one height value per X/Z point. Use meshes for cliffs, tunnels, bridges, and architecture.</p>` },
        { title: "Mountains and Landscapes", definition: "Landscape sculpting organizes large elevation forms into playable routes, landmarks, drainage, and natural transitions.", html: `${steps(["Block large forms at low brush opacity: mountain masses, valleys, coast, and horizon silhouette.", "Reserve flat gameplay areas for combat, buildings, checkpoints, and camera readability.", "Carve valleys and river paths that follow lower elevation; add a water plane after shaping banks.", "Create roads with set-height/flatten tools or splines, then soften shoulders into terrain.", "Use smaller passes for ridges, erosion-like channels, and variation; avoid noise at every scale.", "Walk or drive the level at player scale, checking slope, travel time, sight lines, and navigation."])}<p>Mountains need a broad base, connected ridges, unequal peaks, and material changes by slope/height. Hills use gentler rounded changes. Valleys guide routes and can frame distant landmarks. Erosion concepts—water flowing downhill, sediment collecting, rock exposed on steep slopes—help shapes appear natural even when hand-made.</p><p>Scale is a design choice: realistic kilometers may create empty travel. Compress distances while keeping consistent object, texture, tree, and movement scale.</p>` },
        { title: "Terrain Texturing", definition: "Terrain texturing blends tiled surface materials across the heightmap to communicate ground type, slope, climate, and routes.", html: `${table(["Layer", "Placement logic", "Supporting maps"], [
          ["Grass", "Gentle soil-covered slopes and playable fields.", "Albedo, normal, mask/smoothness."],
          ["Rock", "Steep slopes, cliffs, exposed peaks.", "Strong normal, low/varied smoothness."],
          ["Sand", "Dry flats, beaches, dunes, paths.", "Fine normal, wind variation."],
          ["Snow", "High/cold surfaces and upward-facing areas.", "Soft normal, controlled reflectance."],
          ["Road/soil", "Travel routes and disturbed areas.", "Directional texture and decals/meshes."]
        ])}<p>Paint broad ecological regions first, then add transitions. Texture blending hides hard borders, but muddy equal blending everywhere removes identity. Tiling should match world scale; use material variation, macro textures, decals, and object detail to reduce repetition. Normal maps add small lighting detail without changing silhouette; mask maps pack metallic, ambient occlusion, detail, and smoothness depending on the pipeline.</p>` },
        { title: "Placing Objects", definition: "Object placement turns terrain into an environment by distributing vegetation, rocks, structures, water, routes, and meaningful props.", html: `${concepts([
          ["Manual placement", "Best for landmarks, buildings, cover, route markers, and composition-critical props."],
          ["Tree tools", "Paint optimized tree prototypes with density and variation; respect wind, collider, and billboard settings."],
          ["Detail painting", "Place grass and small plants at high density using terrain detail systems."],
          ["Random/procedural placement", "Scatter within rules for slope, height, spacing, biomes, paths, and exclusions."],
          ["Object, rotation, and scale variation", "Change prefab, rotation, and bounded scale variation to avoid visible repetition without breaking identity."],
          ["Stones and rocks", "Cluster by geological logic; sink some into ground and avoid identical orientation."],
          ["Buildings, roads, water", "Flatten foundations, connect entrances, preserve drainage, and align navigation."],
          ["Performance", "Use instancing/batching, LOD, culling distance, billboards, limited colliders, and sensible density."]
        ])}<div class="mistake-note"><h3>Common mistakes</h3><p>Random does not mean natural. Uniform density, floating roots, trees on roads, identical scale, and colliders on every grass detail create visual and performance problems. Placement rules need exclusion zones and biome logic.</p></div>` },
        { title: "Creating Custom Worlds", definition: "A custom world workflow translates a gameplay theme into terrain form, routes, surface rules, ecosystems, structures, lighting, and optimized set dressing.", html: `${table(["World", "Primary forms", "Placement and gameplay"], [
          ["Forest", "Rolling ground, clearings, streams", "Tree clusters, undergrowth, rocks, sight-line control, trail landmarks."],
          ["Desert", "Dunes, mesas, dry channels", "Sparse shrubs, rock landmarks, ruins, heat/color cues, exposed routes."],
          ["Mountain", "Ridges, valleys, passes", "Rock/snow by slope and height, switchback paths, dramatic silhouettes."],
          ["Village", "Road network and graded plots", "Buildings face routes, social spaces, props, farms, readable entrances."],
          ["Island", "Coastline, central high ground", "Beaches, cliffs, vegetation gradient, water boundary, focal peak."],
          ["Racing", "Track spline, banking, run-off", "Barriers, checkpoints, sight lines, alternate routes, performance at speed."],
          ["Adventure", "Hub and branching routes", "Landmarks, gates, traversal challenges, discoveries, staged vistas."]
        ])}${steps(["Define biome, player actions, camera, travel speed, and target device.", "Sketch routes, landmarks, encounters, safe areas, and boundaries from above.", "Choose terrain dimensions/resolution and block macro elevation.", "Playtest routes before texture or vegetation detail.", "Create layers and placement rules by height, slope, biome, and gameplay exclusion.", "Add landmarks, props, lighting, atmosphere, audio zones, and optimization systems.", "Profile on target hardware and revise density, visibility, texture, and terrain settings."])} ` }
      ],
      demo: { type: "terrain", title: "Interactive Terrain Painter", description: "Raise, lower, smooth, texture, and populate a small heightmap with trees and rocks." },
      codes: [{ name: "RandomPropPlacer.cs", purpose: "Places varied prefabs on a terrain while rejecting steep slopes and keeping a minimum spacing.", code: String.raw`using System.Collections.Generic;
using UnityEngine;

public class RandomPropPlacer : MonoBehaviour
{
    [SerializeField] private Terrain terrain;
    [SerializeField] private GameObject[] prefabs;
    [SerializeField] private int amount = 80;
    [SerializeField] private float minimumSpacing = 4f;
    [SerializeField, Range(0f, 60f)] private float maximumSlope = 35f;
    [SerializeField] private Vector2 scaleRange = new Vector2(0.8f, 1.25f);
    [SerializeField] private int seed = 1234;

    [ContextMenu("Generate Props")]
    public void Generate()
    {
        if (terrain == null || prefabs.Length == 0) return;
        ClearChildren();
        Random.InitState(seed);
        List<Vector3> accepted = new List<Vector3>();
        Vector3 origin = terrain.transform.position;
        Vector3 size = terrain.terrainData.size;

        for (int attempt = 0; attempt < amount * 20 && accepted.Count < amount; attempt++)
        {
            float x = Random.Range(0f, size.x);
            float z = Random.Range(0f, size.z);
            float nx = x / size.x;
            float nz = z / size.z;
            float slope = terrain.terrainData.GetSteepness(nx, nz);
            if (slope > maximumSlope) continue;

            Vector3 point = new Vector3(origin.x + x,
                                        origin.y + terrain.terrainData.GetInterpolatedHeight(nx, nz),
                                        origin.z + z);
            if (accepted.Exists(p => Vector3.Distance(p, point) < minimumSpacing)) continue;

            GameObject prefab = prefabs[Random.Range(0, prefabs.Length)];
            GameObject instance = Instantiate(prefab, point, Quaternion.Euler(0f, Random.Range(0f, 360f), 0f), transform);
            float scale = Random.Range(scaleRange.x, scaleRange.y);
            instance.transform.localScale *= scale;
            accepted.Add(point);
        }
    }

    [ContextMenu("Clear Props")]
    public void ClearChildren()
    {
        for (int i = transform.childCount - 1; i >= 0; i--)
            DestroyImmediate(transform.GetChild(i).gameObject);
    }
}`, setup: "Create a Terrain and an empty PropGenerator object. Attach the script, prepare optimized tree/rock prefabs, and assign them.", inspector: "Assign Terrain and Prefabs; choose Amount, Minimum Spacing, Maximum Slope, Scale Range, and Seed. Use the component context menu Generate Props.", test: "Generate with several seeds, inspect steep slopes and spacing, then enter Play mode and profile. Keep landmarks manually placed.", errors: "This teaching script uses DestroyImmediate for Edit-mode generation; do not call it during gameplay. Floating objects often indicate prefab pivots above the base. Dense placement may be slow because the simple spacing check is O(n²)." }],
      takeaways: ["Terrain resolution should follow gameplay scale, not maximum possible detail.", "Large forms and routes come before surface noise.", "Texture logic uses slope, height, biome, and path meaning.", "Natural placement requires rules and exclusions, not uniform randomness.", "Meshes complement terrain where caves, cliffs, and structures are needed.", "Profile vegetation density, LOD, shadows, and draw distance on target hardware."],
      review: ["Why can a heightmap not create a cave?", "Which tool creates a building pad?", "How should rock and grass layers respond to slope?", "Give four ways to avoid repetitive terrain texture.", "Why are colliders on every grass blade harmful?", "Outline a racing-environment workflow."],
      activity: "Create one 250–500 meter world with a major landmark, a traversable route, two flat gameplay areas, four terrain layers, water, trees, rocks, grass, and one structure. Submit a top view, player-scale view, layer logic, placement rules, and before/after performance comparison."
    },
    {
      id: 2,
      title: "3D Systems, Coordinates and Transformations",
      subtitle: "Understand the 3D scene as connected meshes, materials, lights, cameras, components, and ordered transforms.",
      summary: "Learn coordinate spaces and control translation, rotation, scale, pivots, hierarchy, and combined transformations in Unity.",
      image: "assets/diagrams/lecture-2-transform.svg",
      imageAlt: "3D object showing translation rotation and scaling axes",
      objectives: ["Identify the systems required to render and simulate a 3D scene.", "Convert reasoning between object, local, world, view, and screen spaces.", "Apply translation, rotation, and scaling with correct time and coordinate choices.", "Explain Euler angles, quaternions, pivots, gimbal lock, and transformation order.", "Predict how parent transformations affect child GameObjects."],
      sections: [
        { title: "Introduction to 3D Game Systems", definition: "A 3D game system represents objects with depth, transforms them in a scene, renders them through cameras and lights, and updates behavior through connected components.", html: `${concepts([
          ["Meshes", "Vertices, edges, and triangles describe surface shape. Lower triangle counts are cheaper but may reduce silhouette detail."],
          ["Materials and textures", "A material selects a shader and values; textures supply surface data such as color, normal, roughness, or emission."],
          ["Shaders and rendering", "Shaders calculate visible pixels; rendering sorts objects, transforms geometry, applies lighting, and produces camera images."],
          ["Lighting and cameras", "Lights describe illumination; cameras define projection, framing, clipping, and the player's view."],
          ["Physics and animation", "Physics simulates contact and forces; animation changes skeletons or properties over time."],
          ["Scene graph", "The hierarchy is a parent-child graph. Child transforms inherit parent movement, rotation, and scale."],
          ["GameObjects and components", "GameObjects provide identity and Transform; components add Mesh Renderer, Collider, Rigidbody, Camera, Light, Animator, Audio, or scripts."],
          ["3D world", "A scene combines these systems with rules and input so a spatial model becomes an interactive game."]
        ])}<p>A visible crate may require a GameObject, Transform, mesh, material, Mesh Renderer, Box Collider, optional Rigidbody, audio source, and interaction script. No single component is "the crate"; the configured composition is.</p>` },
        { title: "3D Coordinate Systems", definition: "A coordinate space is a frame of reference used to express a point or direction.", html: `${table(["Space", "Reference", "Typical operation"], [
          ["Object space", "The mesh's authored origin and axes.", "A vertex position before the Transform is applied."],
          ["Local space", "The object's parent.", "Set transform.localPosition for a child control lever."],
          ["World space", "The scene origin and global axes.", "Compare positions of unrelated enemies."],
          ["View space", "The camera position and orientation.", "Determine depth and what is in front of the camera."],
          ["Screen space", "The final display or viewport.", "Place a health label over a world target."],
          ["Parent-child space", "A nested local frame.", "A wheel follows a car while rotating around its own axle."]
        ])}<p>The origin is (0,0,0). A position says where a point is; a direction has orientation and often ignores translation. Unity uses X right, Y up, Z forward for Transform directions. Use <code>TransformPoint</code>/<code>InverseTransformPoint</code> for positions and <code>TransformDirection</code>/<code>InverseTransformDirection</code> for directions. <code>Camera.WorldToScreenPoint</code> connects world and screen coordinates.</p>` },
        { title: "Object Transformations", definition: "A transformation changes an object's position, orientation, or size; Unity stores these in every Transform component.", html: `${concepts([
          ["Translation", "Adds displacement to position without changing orientation or size."],
          ["Rotation", "Changes orientation around an axis or quaternion representation."],
          ["Scale", "Changes size along local axes; it can be uniform or non-uniform."],
          ["Local vs world", "Local values are relative to the parent; world position and rotation are the composed result."],
          ["Pivot / origin", "The point around which rotation and scale occur. Imported pivots strongly affect doors, wheels, and tools."],
          ["Transformation order", "Scale, rotation, and translation are not interchangeable; changing order can produce a different result."],
          ["Combined transforms", "A final model-to-world transform combines scale, rotation, position, and parent transformations."],
          ["Transform component", "Inspector exposes Position, Rotation, and Scale; scripts use transform.position, rotation, and localScale."]
        ])}<div class="classroom-note"><h3>Real-life model</h3><p>A hand is local to a forearm, which is local to an upper arm. Moving the shoulder changes every child, while rotating the wrist does not move the torso. Scene hierarchies behave similarly.</p></div>` },
        { title: "Translation", definition: "Translation moves every point of an object by a displacement vector.", html: `<p>Movement along X, Y, or Z changes position. Movement speed is measured in units per second, so frame-based movement uses <code>speed * Time.deltaTime</code>. World movement uses fixed scene axes; local movement uses the object's rotated right, up, and forward axes.</p>${steps(["Read an input vector.", "Clamp or normalize it so diagonal input is not faster.", "Choose local or world reference axes.", "Multiply direction by movement speed and delta time.", "Apply with transform.position, Transform.Translate, CharacterController.Move, or Rigidbody motion as appropriate."])}<p><code>transform.Translate(Vector3.forward * speed * Time.deltaTime)</code> defaults to local space. Pass <code>Space.World</code> for global axes. Transform motion is simple for non-physical objects; dynamic collision should normally use a Rigidbody or CharacterController.</p>` },
        { title: "Rotation", definition: "Rotation changes the direction of an object around X (pitch), Y (yaw), and Z (roll) axes.", html: `${table(["Representation", "Advantage", "Limitation / use"], [
          ["Euler angles", "Readable as three degree values.", "Order can produce gimbal lock; useful for Inspector editing."],
          ["Quaternion", "Stable composition and smooth shortest-path interpolation.", "Four values are not intuitive; preferred for runtime rotation."],
          ["Local rotation", "Turns relative to parent axes.", "Useful for a turret mounted on a vehicle."],
          ["World rotation", "Turns around global axes.", "Useful when alignment must ignore parent orientation."]
        ])}<p><strong>Gimbal lock</strong> occurs when two Euler rotation axes align, losing an independent direction. Use <code>Transform.Rotate</code> for incremental rotation, <code>Quaternion.Euler</code> to create an orientation, <code>Quaternion.LookRotation</code> to face a direction, and <code>Quaternion.Slerp</code> or <code>RotateTowards</code> for controlled smoothing. Rotation speed is typically degrees per second.</p><div class="mistake-note"><h3>Common mistake</h3><p>Do not directly edit individual quaternion x/y/z fields as if they were Euler degrees. Create or combine quaternions using Unity methods.</p></div>` },
        { title: "Scaling", definition: "Scaling multiplies the object's size along its local X, Y, and Z axes.", html: `${concepts([
          ["Uniform scale", "All axes use the same factor, preserving proportions."],
          ["Non-uniform scale", "Axes use different factors, stretching the object and sometimes distorting lighting or colliders."],
          ["Negative scale", "Mirrors an axis but may reverse triangle winding, normals, animation, or child orientation."],
          ["Local scale", "transform.localScale is relative to the parent; final world scale also contains parent scaling."],
          ["Children", "Scaling a parent scales child positions and visible size, which may be useful for models but risky for physics."],
          ["Import scale", "Correct model scale at import or an empty parent is safer than arbitrary nested non-uniform scale."]
        ])}<p>Incorrect scale can cause stretched textures, unexpected collider size, physics instability, animation mismatch, and inconsistent movement. Treat one Unity unit as a chosen real-world unit—commonly one meter—and keep production assets consistent.</p>` },
        { title: "Combined and Parent-Child Transformations", definition: "A combined transform is the ordered result of multiple transformations, including those inherited from parents.", html: `${table(["Example", "Order and result"], [
          ["Moving vehicle", "Translate the car parent; rotate wheel children locally. Wheels follow the car and retain axle motion."],
          ["Rotating door", "Place the pivot at the hinge, then rotate around local Y. Translating after an incorrect pivot produces an orbit."],
          ["Scaling platform", "Scale a visual child while keeping a stable parent/collider setup to avoid distorting dependent objects."],
          ["Orbiting moon", "Rotate a parent pivot to orbit; rotate the moon child separately to spin."],
          ["Scale then rotate", "The scaled local axes are rotated into world space."],
          ["Rotate then translate", "A local translation follows the rotated axes; a world translation does not."]
        ])}<p>Transformation order matters because matrix multiplication is not commutative. In practice, use clear parent objects for independent responsibilities: root movement, body orientation, camera pivot, and visual scale.</p>` }
      ],
      demo: { type: "transform", title: "Interactive Transform Lab", description: "Move, rotate, scale, and combine transformations on a projected 3D cube." },
      codes: [{ name: "TransformPractice.cs", purpose: "Moves, rotates, and scales an object with keyboard input while keeping values frame-rate independent and scale within safe limits.", code: String.raw`using UnityEngine;

public class TransformPractice : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 4f;
    [SerializeField] private float rotationSpeed = 90f;
    [SerializeField] private float scaleSpeed = 1f;
    [SerializeField] private bool useLocalMovement = true;

    private Vector3 startPosition;
    private Quaternion startRotation;
    private Vector3 startScale;

    private void Start()
    {
        startPosition = transform.position;
        startRotation = transform.rotation;
        startScale = transform.localScale;
    }

    private void Update()
    {
        Vector3 input = new Vector3(Input.GetAxisRaw("Horizontal"),
                                    0f,
                                    Input.GetAxisRaw("Vertical"));
        input = Vector3.ClampMagnitude(input, 1f);
        Space space = useLocalMovement ? Space.Self : Space.World;
        transform.Translate(input * moveSpeed * Time.deltaTime, space);

        float yaw = 0f;
        if (Input.GetKey(KeyCode.Q)) yaw = -1f;
        if (Input.GetKey(KeyCode.E)) yaw = 1f;
        transform.Rotate(Vector3.up, yaw * rotationSpeed * Time.deltaTime, Space.Self);

        float scaleDirection = 0f;
        if (Input.GetKey(KeyCode.Equals)) scaleDirection = 1f;
        if (Input.GetKey(KeyCode.Minus)) scaleDirection = -1f;
        float next = Mathf.Clamp(transform.localScale.x +
                                 scaleDirection * scaleSpeed * Time.deltaTime,
                                 0.25f, 3f);
        transform.localScale = Vector3.one * next;

        if (Input.GetKeyDown(KeyCode.R))
        {
            transform.position = startPosition;
            transform.rotation = startRotation;
            transform.localScale = startScale;
        }
    }
}`, setup: "Create a Cube, attach the script, and place the Scene camera so the cube is visible. A floor grid helps students judge movement and scale.", inspector: "Set Move Speed 4, Rotation Speed 90, Scale Speed 1. Toggle Use Local Movement to compare coordinate spaces.", test: "Use WASD/arrow keys to move, Q/E to rotate, +/- to scale, and R to reset. Rotate first and compare local with world movement.", errors: "If + does not respond, try the Equals key without Shift. If movement axes appear unexpected, check the object's parent rotation and the Use Local Movement option." }],
      takeaways: ["A 3D object is a composition of reusable engine systems.", "Coordinates are meaningful only relative to a reference space.", "Translation, rotation, and scaling are ordered operations.", "Quaternions are preferred for runtime orientation composition.", "Clean pivots and hierarchy make complex movement understandable.", "Consistent scale improves art, physics, and animation integration."],
      review: ["Distinguish mesh, material, texture, and shader.", "When should a direction use TransformDirection instead of TransformPoint?", "Why can diagonal movement become too fast?", "What problem do quaternions avoid?", "How does parent scale affect a child?", "Explain why a door needs a hinge pivot."],
      activity: "Build a solar-system hierarchy or vehicle rig with at least three parent levels. Demonstrate local and world movement, uniform and non-uniform scale, a correct pivot, and two different transformation orders. Submit screenshots of the hierarchy and a short prediction-versus-result table."
    },
    {
      id: 3,
      title: "Vectors, Scenes, Cameras and Game Perspectives",
      subtitle: "Use vectors to reason about motion and forces, organize scenes, and select cameras that support the intended play.",
      summary: "Practice vector operations, scene management, camera properties, and perspective choices from first-person to isometric.",
      image: "assets/diagrams/lecture-3-camera.svg",
      imageAlt: "Camera viewpoints surrounding a game object with vector arrows",
      objectives: ["Calculate direction, magnitude, normalization, distance, dot product, and cross product.", "Apply vectors to movement, aiming, forces, normals, lighting, and collision response.", "Plan scenes for menus, gameplay, persistent systems, and level transitions.", "Configure perspective and orthographic cameras, clipping, FOV, and follow behavior.", "Compare common game perspectives and match them to game genres."],
      sections: [
        { title: "2D Vectors", definition: "A 2D vector is an ordered pair (x, y) that can represent direction and magnitude, displacement, velocity, or any quantity with two components.", html: `<p>Magnitude is <code>√(x²+y²)</code>. Normalization divides by magnitude to produce length 1 while preserving direction. Addition combines movements; subtraction finds displacement; scalar multiplication changes length; distance is the magnitude of the difference.</p>${table(["Operation", "Meaning", "2D game use"], [
          ["A + B", "Combine component-wise.", "Player input plus conveyor movement."],
          ["B - A", "Vector from A to B.", "Direction from enemy to player."],
          ["A × scalar", "Change magnitude or reverse if negative.", "Direction multiplied by speed."],
          ["Normalize(A)", "Unit direction.", "Equal speed for any input magnitude."],
          ["Dot(A,B)", "Alignment: positive same side, zero perpendicular, negative opposite.", "Test whether target is in front."],
          ["Distance(A,B)", "Length of B-A.", "Trigger enemy awareness inside a radius."]
        ])}<p>Example: (3,4) has magnitude 5 and normalized value (0.6,0.8). At speed 10 it becomes velocity (6,8) units per second.</p>` },
        { title: "3D Vectors", definition: "A 3D vector adds a z component, allowing direction and magnitude through three-dimensional space.", html: `<p>The 2D operations extend component-wise. Unity's <code>Vector3</code> provides magnitude, normalized, Distance, Dot, Cross, Lerp, MoveTowards, Reflect, and ProjectOnPlane. The <strong>cross product</strong> creates a vector perpendicular to two inputs; its orientation follows the coordinate convention.</p>${concepts([
          ["Direction between objects", "(target.position - source.position).normalized"],
          ["Distance", "Vector3.Distance(a,b), or squared distance for many comparisons."],
          ["Velocity", "Direction and speed combined; position change per second."],
          ["Force", "A vector with direction and magnitude that accelerates a body."],
          ["Dot product", "Measures directional alignment; useful for view cones and slope tests."],
          ["Cross product", "Produces perpendicular right/up directions, surface orientation, or rotation axes."]
        ])}<div class="mistake-note"><h3>Common mistakes</h3><p>Do not normalize a vector when its magnitude carries useful information such as speed. Avoid exact equality comparisons on calculated floating-point vectors. For movement on the ground, remove or project out vertical components.</p></div>` },
        { title: "Use of Vectors in Games", definition: "Vectors are the common language for spatial relationships and change in a game simulation.", html: `${concepts([
          ["Movement", "Input creates a desired direction for players and enemies; pathfinding produces a series of direction segments."],
          ["Camera and tracking", "Forward/right/up vectors define camera motion; target-source gives the tracking direction."],
          ["Shooting and projectiles", "A ray uses origin plus direction; projectile velocity combines aim direction and speed, then gravity changes it."],
          ["Distance and AI", "Distance activates attacks, level-of-detail, sound, and optimization zones."],
          ["Collision response", "Surface normals and incoming velocity calculate sliding, reflection, and separation."],
          ["Lighting and normals", "Dotting light direction with a surface normal estimates how directly the light reaches it."]
        ])}<p>Practical example: a guard computes the normalized direction to the player, uses a dot product with its forward vector for field-of-view, confirms distance, raycasts for visibility, then moves along a navigation path.</p>` },
        { title: "Scenes and Scene Management", definition: "A scene is a saved collection of GameObjects and settings that represents a menu, level, test area, or other game state.", html: `${concepts([
          ["Hierarchy and objects", "Each scene stores its root objects and parent-child graph."],
          ["Loading and switching", "SceneManager.LoadScene replaces or adds scenes; Build Settings must include runtime scene names/indexes."],
          ["Unloading", "Additive scenes can be unloaded to release their objects and resources."],
          ["Persistent objects", "DontDestroyOnLoad preserves selected managers, audio, or player data across scene changes."],
          ["Common scene plan", "Boot → Main Menu → Gameplay levels → Game Over / Results."],
          ["Additive composition", "Load shared lighting, UI, or world regions separately for large projects."]
        ])}<p>A persistent manager must not be duplicated every time a level loads. Use a single boot path or a guarded singleton, and store long-term data separately from scene objects. Test direct scene entry as well as normal navigation.</p>` },
        { title: "Cameras", definition: "A camera defines which objects are visible and projects 3D positions into a 2D image.", html: `${table(["Property / type", "Effect", "Design use"], [
          ["Perspective", "Distant objects appear smaller.", "Natural depth for first- and third-person games."],
          ["Orthographic", "Size does not change with depth.", "2D, strategy, map, and stylized isometric views."],
          ["Field of View", "Vertical viewing angle for perspective cameras.", "Higher FOV shows more but exaggerates edges."],
          ["Near / far clip", "Renderable depth interval.", "A large ratio can reduce depth precision; exclude unnecessary distance."],
          ["Position / rotation", "Determines viewpoint and direction.", "First-person attaches near head; top-down sits above."],
          ["Multiple cameras", "Render different views, layers, or viewports.", "Mini-map, split screen, security monitor."],
          ["Camera follow", "Tracks a target with offset and smoothing.", "Third-person, racing, platformer."],
          ["Switching", "Enable, prioritize, or blend between camera setups.", "Gameplay to cutscene, aim mode, vehicle entry."]
        ])}<p>The Camera tagged <strong>MainCamera</strong> is found by common Unity APIs. A good follow camera separates target tracking, look direction, collision avoidance, smoothing, and user control instead of simply becoming a rigid child.</p>` },
        { title: "Game Perspectives and Viewing Angles", definition: "Game perspective is the spatial relationship between camera, player, and world that controls awareness, precision, immersion, and information.", html: `${concepts([
          ["First-person", "Camera represents the character's eyes; immersive aiming but limited body/world awareness."],
          ["Third-person", "Camera follows outside the character; shows body animation and nearby threats."],
          ["Over-the-shoulder", "Offset third-person framing supports aiming while retaining character context."],
          ["Side-scrolling", "Mostly lateral view emphasizes timing, silhouettes, and readable platforms."],
          ["Top-down / bird's-eye", "View from above gives spatial awareness; bird's-eye may be higher and more map-like."],
          ["Isometric", "Angled view with stable axes; often orthographic for readable tactical space."],
          ["Fixed camera", "Designed viewpoints create cinematic composition but require careful transitions and controls."],
          ["Camera movement", "Position, rotation, zoom, shake, and transitions are gameplay feedback, not decoration alone."]
        ])}` },
        { title: "Game Types by Camera Angle", definition: "Genres often adopt camera angles that reveal the information and actions their core mechanics require.", html: `${table(["Game type", "Typical camera", "Why it fits"], [
          ["Endless runner", "Behind or side view", "Shows upcoming hazards and forward momentum."],
          ["Platform game", "Side or third-person", "Makes jump distance and landing surfaces readable."],
          ["Bird's-eye / strategy", "Top-down", "Displays units, routes, territory, and tactical relationships."],
          ["Racing", "Chase, cockpit, or hood", "Balances track visibility, speed, and immersion."],
          ["First-person game", "Eye-level perspective", "Precise aim and embodied exploration."],
          ["Third-person game", "Follow or over-shoulder", "Shows movement, combat space, and character animation."],
          ["Isometric game", "Angled orthographic/perspective", "Stable spatial planning with strong environmental readability."],
          ["Side-scrolling game", "Lateral", "Constrains navigation and focuses timing."],
          ["Sports game", "Broadcast, player follow, or end view", "Communicates formation, ball position, and play direction."]
        ])}<p>No choice is universally best. Camera angle affects controls, level geometry, enemy spawning, animation detail, occlusion, UI, and performance. Prototype camera and movement together.</p>` }
      ],
      demo: { type: "camera", title: "Vector and Camera Perspective Lab", description: "Switch views and inspect how forward, right, target direction, magnitude, and projection change." },
      codes: [{ name: "CameraModeController.cs", purpose: "Switches one camera among first-person, third-person, top-down, side, and isometric poses while following a target.", code: String.raw`using UnityEngine;

public class CameraModeController : MonoBehaviour
{
    public enum ViewMode { FirstPerson, ThirdPerson, TopDown, Side, Isometric }

    [SerializeField] private Transform target;
    [SerializeField] private ViewMode viewMode = ViewMode.ThirdPerson;
    [SerializeField] private float followSmoothness = 8f;

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Alpha1)) viewMode = ViewMode.FirstPerson;
        if (Input.GetKeyDown(KeyCode.Alpha2)) viewMode = ViewMode.ThirdPerson;
        if (Input.GetKeyDown(KeyCode.Alpha3)) viewMode = ViewMode.TopDown;
        if (Input.GetKeyDown(KeyCode.Alpha4)) viewMode = ViewMode.Side;
        if (Input.GetKeyDown(KeyCode.Alpha5)) viewMode = ViewMode.Isometric;
    }

    private void LateUpdate()
    {
        if (target == null) return;

        Vector3 localOffset;
        Quaternion desiredRotation;

        switch (viewMode)
        {
            case ViewMode.FirstPerson:
                localOffset = new Vector3(0f, 1.65f, 0.15f);
                desiredRotation = target.rotation;
                break;
            case ViewMode.TopDown:
                localOffset = new Vector3(0f, 12f, 0f);
                desiredRotation = Quaternion.Euler(90f, 0f, 0f);
                break;
            case ViewMode.Side:
                localOffset = new Vector3(9f, 3f, 0f);
                desiredRotation = Quaternion.Euler(12f, -90f, 0f);
                break;
            case ViewMode.Isometric:
                localOffset = new Vector3(8f, 8f, -8f);
                desiredRotation = Quaternion.Euler(30f, -45f, 0f);
                break;
            default:
                localOffset = new Vector3(0f, 3.2f, -6f);
                desiredRotation = Quaternion.LookRotation(target.position + Vector3.up - (target.position + target.TransformDirection(localOffset)));
                break;
        }

        Vector3 desiredPosition = target.TransformPoint(localOffset);
        float t = 1f - Mathf.Exp(-followSmoothness * Time.deltaTime);
        transform.position = Vector3.Lerp(transform.position, desiredPosition, t);
        transform.rotation = Quaternion.Slerp(transform.rotation, desiredRotation, t);
    }
}`, setup: "Create a moving target and Main Camera, attach this script to the camera, and assign the target Transform.", inspector: "Choose an initial View Mode and Follow Smoothness near 8. Ensure the camera retains the MainCamera tag.", test: "Press keys 1–5 while the target moves. Observe awareness, apparent depth, and control readability in each view.", errors: "If the camera appears inside geometry, add camera collision handling for production. If isometric axes rotate with the target unexpectedly, replace TransformPoint with target.position + localOffset for a world-aligned view." }],
      takeaways: ["Vectors encode both spatial direction and meaningful magnitude.", "Dot and cross products answer different spatial questions.", "Scenes separate and compose game states and levels.", "Perspective and orthographic cameras communicate depth differently.", "Camera angle determines what information and actions are easy.", "Prototype camera, controls, and level layout as one system."],
      review: ["Normalize (3,4) and explain what information is lost.", "What does a negative dot product imply?", "Give two uses for the cross product.", "Why use additive scene loading?", "Compare perspective and orthographic projection.", "Match a strategy game and FPS to suitable views and justify each."],
      activity: "Create a small scene with a player, target, obstacles, and two levels. Visualize direction and distance with Debug.DrawRay, then implement at least three switchable cameras. Ask a peer to complete the same navigation task in each view and record time, mistakes, and comments."
    },
    {
      id: 7,
      title: "Acquiring and Importing Game Assets",
      subtitle: "Find legal, compatible content; import it safely; and assemble a first game from models, animation, audio, textures, and prefabs.",
      summary: "Evaluate asset sources and licenses, use the Unity Asset Store and Package Manager, fix common import problems, and build a small imported-asset game.",
      image: "assets/diagrams/lecture-7-assets.svg",
      imageAlt: "Asset workflow from licensed online source through Unity import settings to a game prefab",
      objectives: ["Classify the major asset types used by games.", "Evaluate online sources for license, attribution, compatibility, quality, and performance.", "Use Asset Store search, account, Package Manager, packages, and direct imports safely.", "Configure model, texture, audio, material, and animation import settings.", "Build a playable mini-project using imported environment, player, animation, audio, and collectibles."],
      sections: [
        { title: "Game Assets", definition: "A game asset is a reusable content or code resource imported, created, or configured for use in a project.", html: `${concepts([
          ["3D models", "Meshes for characters, props, architecture, vehicles, terrain pieces, and effects."],
          ["2D images", "Sprites, sprite sheets, backgrounds, icons, concept art, decals, and UI panels."],
          ["Textures and materials", "Surface image data plus shader configuration that controls rendering."],
          ["Animations", "Character skeleton motion, object clips, curves, controllers, and avatar data."],
          ["Audio and music", "Sound effects, dialogue, ambience, loops, and musical tracks."],
          ["Scripts and packages", "Reusable behavior, editor tools, libraries, shaders, and engine integrations."],
          ["Prefabs and effects", "Configured GameObject hierarchies and reusable particle/visual-effect systems."],
          ["Fonts and UI", "Typeface files, icons, atlases, cursors, menus, HUD components, and accessibility assets."]
        ])}<p>An asset is not ready merely because it imports. It must fit art direction, scale, technical budget, pipeline, gameplay purpose, and license. Keep the original download, license evidence, version, source link, and modifications documented.</p>` },
        { title: "Acquiring Assets and Licensing", definition: "Asset acquisition is the technical and legal process of obtaining content with permission suitable for the project's intended use and distribution.", html: `${table(["Source type", "Examples of content", "Evaluation"], [
          ["Unity Asset Store", "Packages, tools, models, VFX, audio", "Unity version/pipeline, reviews, documentation, publisher support, license."],
          ["Free/paid marketplaces", "2D, 3D, UI, templates", "Original creator, license tier, commercial rights, format, quality."],
          ["3D model websites", "FBX/OBJ/glTF models and animation", "Topology, rig, textures, scale, redistribution terms."],
          ["Texture websites", "PBR albedo/normal/mask/height maps", "Resolution, seamlessness, scan license, attribution."],
          ["Audio websites", "Effects, ambience, music", "Loop quality, loudness, edit rights, Content ID risk, attribution."],
          ["Open-source libraries", "Code, tools, art, datasets", "Exact license, dependencies, notices, source obligations." ]
        ])}<h3>Legal and ethical checks</h3>${list([
          "A <strong>free-use</strong> license still has conditions; free price does not mean no copyright.",
          "A <strong>commercial-use</strong> license permits qualifying commercial projects but may limit seats, revenue, products, or media.",
          "<strong>Attribution</strong> requires credit in the specified form and location.",
          "<strong>Royalty-free</strong> usually means no per-use royalty after lawful licensing, not public ownership.",
          "<strong>Public domain</strong> content has no applicable copyright restrictions, but trademarks, personality rights, or source accuracy can remain relevant.",
          "<strong>Redistribution restrictions</strong> normally prohibit sharing source assets so others can extract or resell them.",
          "Avoid stolen/reuploaded assets: verify the creator, official source, license page, and consistency of the publisher's portfolio.",
          "Record license text and proof at acquisition because online pages can change. Ask an instructor or legal professional when rights are unclear."
        ])}` },
        { title: "Unity Asset Store Workflow", definition: "The Unity Asset Store is a curated marketplace connected to a Unity account and project import workflows.", html: `${steps([
          "Search using function and style terms; filter category, price, rating, render pipeline, Unity version, platform, and release date where available.",
          "Open the publisher page, inspect screenshots/video, package contents, documentation, update history, supported pipelines, dependencies, and reviews.",
          "Confirm the license and whether an extension/tool uses per-seat terms. Check that the package supports the course's Unity version.",
          "Add the asset to the signed-in account. In Unity, open Window → Package Manager and select My Assets.",
          "Download, review package contents, and import into a test project or clean branch before the main project.",
          "Read setup instructions, resolve dependencies, and test sample scenes without copying unnecessary demonstration content into production."
        ])}<div class="mistake-note"><h3>Common mistake</h3><p>Importing a large package directly into the main project can overwrite settings, add conflicting dependencies, or scatter files. Test first, use version control, and import only required content.</p></div>` },
        { title: "Importing Assets into Unity", definition: "Importing converts source files and packages into Unity-managed assets with platform-specific metadata and generated data. Model import settings, texture import settings, audio import settings, and animation import settings should be reviewed before duplication.", html: `${table(["Asset", "Important import settings", "Frequent problem"], [
          ["Model", "Scale factor/units, mesh compression, normals/tangents, read/write, materials, rig, animation.", "Wrong size, orientation, pivot, missing material, excessive polygons."],
          ["Texture", "Type, color space, alpha, max size, compression, filter, wrap, normal-map flag.", "Blur, seams, incorrect color, huge memory, reversed normal appearance."],
          ["Audio", "Load type, compression format/quality, sample rate, mono, preload, streaming.", "Large memory, delay, bad loop, clipping, inaudible 3D settings."],
          ["Animation", "Rig type/avatar, clip ranges, loop, root transform, root motion.", "Avatar invalid, sliding feet, missing clips, wrong orientation."],
          ["Material/shader", "Render pipeline shader, texture slots, transparency, tiling.", "Pink material from shader incompatibility or missing textures."],
          ["Package", "Dependencies, settings, namespaces, samples.", "Version conflict, broken references, unwanted project changes."]
        ])}${steps(["Create organized Assets subfolders before importing: Art/Models, Textures, Materials, Animations, Audio, Prefabs, Scripts, ThirdParty.", "Import by drag-and-drop into the intended folder, Assets → Import Package, or Package Manager according to source type.", "Configure the source asset in Inspector before placing many copies.", "Create or repair materials, confirm scale and orientation beside a known one-meter reference, and test animation/avatar.", "Add simple colliders and scripts to a clean root object; save the configured result as a prefab.", "Move or rename assets only inside Unity so .meta files and references remain paired; use version control."])}<p>Broken references often come from deleted/missing meta files or scripts. Missing materials require assigning extracted or newly created materials. Scale problems should be corrected consistently at source/import or on a prefab root. Shader compatibility depends on the active render pipeline.</p>` },
        { title: "Sample Game: Imported Relic Run", definition: "The first imported-asset mini-project proves that separately sourced content can be normalized into one consistent, playable scene.", html: `<p><strong>Concept:</strong> guide an imported character through an imported ruin, collect relics, avoid collisions, and reach the portal before time expires. The player model uses an imported idle/walk animation; the environment supplies meshes and materials; pickup and hit audio confirm events.</p>${steps([
          "Create an Asset Register listing name, source, license, version, folder, scale, and modifications.",
          "Import the environment into a test scene, repair materials, measure scale, remove demo scripts, and add simplified colliders.",
          "Import the player model and animation; configure the rig/avatar and create a prefab root with movement collider.",
          "Attach a beginner player controller and follow camera; test slope, step, and obstacle behavior.",
          "Create relic prefabs with trigger, rotating visual, sound, and score value.",
          "Add score/timer UI, portal win condition, hazard/game-over response, restart, and background audio.",
          "Test clean import on version control, missing-reference scan, target build, and required attribution/credits."
        ])}<p>This lecture's goal is acquisition and safe import. Lecture 8 continues by restructuring, integrating, polishing, and optimizing assets into a more complete production flow.</p>` }
      ],
      demo: { type: "assetflow", title: "Asset Import Workflow Lab", description: "Move an asset through license review, clean import, configuration, prefab creation, and scene testing." },
      codes: [{ name: "ImportedPlayerController.cs", purpose: "Moves an imported character with CharacterController and updates an Animator speed parameter without depending on root motion.", code: String.raw`using UnityEngine;

[RequireComponent(typeof(CharacterController))]
public class ImportedPlayerController : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private float moveSpeed = 4f;
    [SerializeField] private float turnSpeed = 12f;
    [SerializeField] private float gravity = -20f;

    private CharacterController controller;
    private float verticalSpeed;

    private void Awake()
    {
        controller = GetComponent<CharacterController>();
    }

    private void Update()
    {
        Vector2 input = new Vector2(Input.GetAxisRaw("Horizontal"),
                                    Input.GetAxisRaw("Vertical"));
        input = Vector2.ClampMagnitude(input, 1f);
        Vector3 direction = new Vector3(input.x, 0f, input.y);

        if (direction.sqrMagnitude > 0.01f)
        {
            Quaternion targetRotation = Quaternion.LookRotation(direction);
            transform.rotation = Quaternion.Slerp(transform.rotation,
                                                  targetRotation,
                                                  turnSpeed * Time.deltaTime);
        }

        if (controller.isGrounded && verticalSpeed < 0f) verticalSpeed = -2f;
        verticalSpeed += gravity * Time.deltaTime;
        Vector3 motion = direction * moveSpeed;
        motion.y = verticalSpeed;
        controller.Move(motion * Time.deltaTime);

        if (animator != null)
            animator.SetFloat("Speed", input.magnitude, 0.1f, Time.deltaTime);
    }
}`, setup: "Create an empty PlayerRoot with CharacterController and this script. Put the imported character model/Animator as a child so model orientation and scale can be corrected without affecting movement.", inspector: "Assign the child Animator. Set CharacterController height, radius, center, and step offset to fit the model. Animator Controller needs a float parameter named Speed.", test: "Use WASD, check movement/collision, confirm Idle↔Walk blending, and inspect feet/orientation from several camera angles.", errors: "If the model faces sideways, rotate only the visual child. If it floats, correct the model/pivot or controller center. If animation does not change, verify Animator assignment and exact Speed parameter spelling." }],
      takeaways: ["Price and permission are different questions.", "License evidence and source records are production assets too.", "Test large packages before importing into the main project.", "Normalize scale, materials, rigs, and folders before duplication.", "Pink materials usually signal shader/pipeline incompatibility.", "A prefab is the reusable integration boundary for imported content."],
      review: ["What makes royalty-free different from public domain?", "Why keep a local license record?", "Which settings matter for a 3D model import?", "How can a texture create excessive memory use?", "What causes pink materials?", "Why place an imported model under a clean player root?"],
      activity: "Source one environment, character/model, animation, texture set, and sound from lawful sources. Create an Asset Register, import into organized folders, make normalized prefabs, and build Relic Run with collision, five collectibles, score, win/lose, audio, and credits."
    },
    {
      id: 8,
      title: "Asset Integration and Sample Game Development",
      subtitle: "Turn imported content into a coherent, optimized game with menus, controllers, combat or obstacles, UI, audio, state, and build preparation.",
      summary: "Continue Lecture 7 by cleaning assets, integrating systems, developing a richer sample game, and comparing optimization choices.",
      image: "assets/diagrams/lecture-8-integration.svg",
      imageAlt: "Imported assets integrated into a game scene through prefab gameplay UI audio and optimization stages",
      objectives: ["Prepare imported assets with stable names, pivots, scale, materials, colliders, rigs, licenses, and prefabs.", "Integrate environment, character, props, lighting, camera, physics, animation, audio, and UI.", "Build a sample game with start, play, pause, health, score, win, lose, and restart states.", "Measure polygon, texture, audio, mesh, material, and draw-call costs.", "Apply batching, LOD, occlusion, compression, and mobile-focused optimization."],
      sections: [
        { title: "Preparing Imported Assets", definition: "Asset preparation converts raw imported files into named, scaled, oriented, material-correct, legally documented, and reusable production prefabs.", html: `${steps([
          "Rename folders and assets consistently without destroying source identity; move them inside Unity to preserve .meta references.",
          "Compare against a one-meter reference; correct import scale or a clean prefab root, not many scene instances.",
          "Fix orientation so gameplay forward/up conventions match; use a visual child when source axes differ.",
          "Correct pivots in the DCC source or create a parent pivot object for doors, weapons, wheels, and placement.",
          "Apply compatible shaders/materials and reconnect textures with correct color/normal/map settings.",
          "Optimize mesh import, remove unnecessary read/write, generate or preserve appropriate normals, and create LOD variants.",
          "Add simple colliders, configure Rigidbody only where needed, configure rig/clips/Animator, then save a tested prefab.",
          "Store license/source/attribution in the Asset Register and remove demo content not needed by the project."
        ])}${table(["Problem", "Symptom", "Correction"], [
          ["Scale", "Character dwarfs doors or physics behaves oddly.", "Normalize import units/root scale; verify with known reference."],
          ["Orientation", "Forward movement is sideways/backward.", "Rotate visual child or correct source/export axes."],
          ["Pivot", "Door or weapon rotates around center/world.", "Author correct pivot or use an empty parent at hinge/grip."],
          ["Material", "Pink, black, too shiny, missing texture.", "Use pipeline shader, correct map type/color space, assign material."],
          ["Collider", "Snags, falls through, or costs too much.", "Use simple fitted shapes and correct layer/body configuration."],
          ["Animation", "T-pose, sliding, wrong clips.", "Configure rig/avatar, split clips, loop motion, and root settings."]
        ])}` },
        { title: "Integrating Assets into a Scene", definition: "Integration connects prepared assets to shared gameplay, rendering, physics, animation, audio, camera, and interface systems.", html: `${concepts([
          ["Environment setup", "Assemble modular pieces on a grid, fix seams, define routes/boundaries, and bake or configure navigation."],
          ["Character and props", "Place prefab roots, preserve scale, create spawn points, and use purposeful prop clusters."],
          ["Lighting", "Match material pipeline, establish key/ambient light, bake static data, and use probes for moving assets."],
          ["Camera", "Set follow/look targets, collision, FOV, framing, and state changes for gameplay and menus."],
          ["Colliders / Rigidbody", "Set layers, simple contact shapes, body type, interpolation, constraints, and detection mode."],
          ["Animation", "Attach Animator Controller/avatar, set parameters from gameplay, and keep motion authority clear."],
          ["Sound", "Separate music, ambience, UI, and spatial effects; use mixer groups and controlled voice counts."],
          ["UI", "Connect score, health, objectives, menus, pause, win/lose panels, safe areas, and readable scaling."]
        ])}<p>Integrate one vertical slice first: a small space where the player can move, interact, take damage, score, hear feedback, pause, win, and restart. This reveals cross-system problems before the entire environment is dressed.</p>` },
        { title: "Sample Game: Relic Run — Expedition", definition: "The Lecture 8 sample is an expanded production slice in which the player explores imported ruins, avoids or defeats hazards, manages health, and collects enough relics to open an exit.", html: `<p>This continues Lecture 7 but adds production structure instead of repeating acquisition. Required states are <strong>Start Menu → Playing ↔ Paused → Won/Lost → Restart</strong>.</p>${steps([
          "Build a start menu with title, Play, Controls, and Quit (where supported). Start gameplay with a clean time scale and input state.",
          "Use the prepared player prefab, movement controller, Animator, and camera controller.",
          "Assemble environment modules; place colliders, lighting/probes, ambience, and navigation landmarks.",
          "Add enemies or moving obstacles with clear warning, damage, cooldown, and response animation/sound.",
          "Add collectibles with score feedback and enough distribution to teach routes.",
          "Create health and score UI; add sound effects, mixer-balanced music, and mute/volume controls if scope allows.",
          "Open the exit when the score target is reached. Health zero loses; reaching the open exit wins.",
          "Pause using unscaled UI input, show pause menu, resume correctly, and make restart restore all global state.",
          "Prepare scene order, Player Settings, input, credits/licenses, and target-quality options for build."
        ])}<div class="classroom-note"><h3>Practical difference from Lecture 7</h3><p>Lecture 7 proves lawful acquisition and correct import. Lecture 8 proves system integration, consistent style, game-state management, optimization, and build readiness.</p></div>` },
        { title: "Asset Optimization", definition: "Asset optimization reduces processing, memory, storage, and rendering cost while preserving the visual information and interaction the game needs.", html: `${table(["Metric", "High-cost version", "Optimized decision"], [
          ["Polygon count", "Dense unseen detail on every prop", "Silhouette-focused mesh, LOD levels, remove hidden faces."],
          ["Texture resolution", "4K on small distant props", "Screen-size budget, atlases where suitable, mipmaps."],
          ["Texture compression", "Uncompressed RGBA", "Platform format with tested quality; correct alpha and color space."],
          ["Audio compression", "Long uncompressed clips loaded in memory", "Use suitable audio compression: Vorbis/ADPCM choice, mono for 3D, streaming for long music."],
          ["Mesh compression", "Full precision everywhere", "Test mesh compression without visible deformation."],
          ["Material count", "Many unique materials/submeshes", "Shared materials/atlases where art and batching allow."],
          ["Draw calls", "Every object/material rendered separately", "Batching, instancing, static batching, SRP Batcher, fewer state changes."],
          ["Visibility", "Full-detail world always rendered", "LOD Groups, frustum/occlusion culling, distance culling."],
          ["Project size", "Unused source, samples, and duplicate assets", "Dependency-aware cleanup in version control; preserve licensed originals outside build if needed."],
          ["Mobile", "Realtime shadows/lights, transparency, large textures", "Baked light, limited overdraw, compressed assets, lower density, device profiles."]
        ])}<p>Optimization is evidence-driven. Use the Profiler, Frame Debugger, Memory Profiler, Stats, build report, and target hardware. A lower polygon count may not help if transparent overdraw or shader complexity is the actual bottleneck.</p>` }
      ],
      demo: { type: "integration", title: "Sample-Game Integration Flow", description: "Advance through the production states and compare a raw imported scene with an optimized build." },
      codes: [{ name: "SampleGameManager.cs", purpose: "Controls start, play, pause, win, lose, score, health, restart, and UI panels for the integrated sample game.", code: String.raw`using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;

public class SampleGameManager : MonoBehaviour
{
    public enum GameState { StartMenu, Playing, Paused, Won, Lost }

    [SerializeField] private int relicTarget = 8;
    [SerializeField] private int startingHealth = 100;
    [SerializeField] private TMP_Text scoreText;
    [SerializeField] private TMP_Text healthText;
    [SerializeField] private TMP_Text stateText;
    [SerializeField] private GameObject startPanel;
    [SerializeField] private GameObject pausePanel;
    [SerializeField] private GameObject resultPanel;

    public GameState State { get; private set; }
    private int score;
    private int health;

    private void Start()
    {
        health = startingHealth;
        SetState(GameState.StartMenu);
        RefreshUI();
    }

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Escape))
        {
            if (State == GameState.Playing) SetState(GameState.Paused);
            else if (State == GameState.Paused) SetState(GameState.Playing);
        }
    }

    public void BeginGame() => SetState(GameState.Playing);

    public void AddRelic(int amount)
    {
        if (State != GameState.Playing) return;
        score += amount;
        RefreshUI();
        if (score >= relicTarget) Win();
    }

    public void ApplyDamage(int amount)
    {
        if (State != GameState.Playing) return;
        health = Mathf.Max(0, health - amount);
        RefreshUI();
        if (health == 0) SetState(GameState.Lost);
    }

    public void Win()
    {
        if (State == GameState.Playing) SetState(GameState.Won);
    }

    public void Restart()
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
    }

    private void SetState(GameState next)
    {
        State = next;
        Time.timeScale = (next == GameState.Paused || next == GameState.StartMenu || next == GameState.Won || next == GameState.Lost) ? 0f : 1f;
        startPanel.SetActive(next == GameState.StartMenu);
        pausePanel.SetActive(next == GameState.Paused);
        resultPanel.SetActive(next == GameState.Won || next == GameState.Lost);
        stateText.text = next == GameState.Won ? "Expedition complete" : next == GameState.Lost ? "Expedition failed" : next.ToString();
    }

    private void RefreshUI()
    {
        scoreText.text = $"Relics: {score} / {relicTarget}";
        healthText.text = $"Health: {health}";
    }
}`, setup: "Create a GameManager and three UI panels with buttons wired to BeginGame and Restart. Add TMP score, health, and state labels. Damage and collectible scripts should call the public methods.", inspector: "Assign every label/panel, set Relic Target and Starting Health, and add the scene to Build Settings.", test: "Test menu→play, pause→resume, repeated damage, score target, win, lose, and restart from every state. Confirm Time.timeScale returns to 1.", errors: "Null references mean UI assignments are missing. UI animations that must run while paused should use unscaled time. Prevent gameplay scripts from acting unless State is Playing." }],
      takeaways: ["Preparation normalizes assets before scene duplication.", "Integration is tested through a vertical slice across all systems.", "Game states prevent menus, pause, win, and loss from conflicting.", "Lecture 8 advances Lecture 7 from import correctness to production readiness.", "Draw calls, materials, overdraw, memory, and visibility matter alongside polygons.", "Optimization decisions must be measured on target hardware."],
      review: ["When should a pivot parent be used?", "What belongs in an asset-preparation checklist?", "Define a vertical slice.", "Why explicitly model game states?", "How can material count increase draw calls?", "What mobile optimizations target overdraw and memory?"],
      activity: "Expand the Lecture 7 project into Relic Run — Expedition with start menu, pause, imported character/animation, obstacle or enemy, health, score, audio, win/lose, restart, and build settings. Compare raw and optimized versions using at least four measurements and explain each visual tradeoff."
    },
    {
      id: 9,
      title: "3D Animation",
      subtitle: "Build believable character and object motion with rigs, clips, Animator state machines, blending, root motion, IK, and events.",
      summary: "Learn 3D animation principles and implement a controllable Unity character animation system before the midterm.",
      image: "assets/diagrams/lecture-9-animation.svg",
      imageAlt: "Rigged character poses moving through an Animator state machine from idle to walk run and jump",
      objectives: ["Explain frames, keyframes, curves, interpolation, timing, spacing, loops, and playback speed.", "Describe skeletons, bones, joints, hierarchy, skinning, weights, humanoid and generic rigs.", "Build Animator Controllers with states, parameters, transitions, exit time, and blend trees.", "Import FBX animation, configure avatars, split clips, loop, retarget, and choose root motion.", "Connect character, object, IK, and event animation to gameplay safely."],
      sections: [
        { title: "Introduction to 3D Animation", definition: "3D animation changes transforms, skeleton poses, blend shapes, materials, or procedural targets over time to communicate action, force, emotion, state, and environmental life.", html: `${concepts([
          ["Character animation", "Uses a rig to pose a skinned mesh for locomotion, combat, emotion, and interaction."],
          ["Object animation", "Changes doors, fans, platforms, elevators, traps, collectibles, cameras, or material properties."],
          ["Environmental animation", "Moves vegetation, machinery, water, cloth, crowds, and atmospheric elements."],
          ["Procedural animation", "Calculates motion at runtime from physics, targets, terrain, noise, or gameplay constraints."],
          ["Importance", "Animation communicates anticipation, action, recovery, weight, state, hit timing, personality, and control responsiveness."],
          ["Gameplay contract", "Visual timing must agree with movement, collision, damage windows, sound, and player input."]
        ])}<p>A walk clip is not merely decoration: foot contact, speed, turning, camera response, and collision motion must agree or the character appears to slide.</p>` },
        { title: "Basic Animation Concepts", definition: "Animation controls how poses and values change over a timeline, with selected keyframes and interpolation generating the in-between motion.", html: `${table(["Concept", "Meaning", "Design effect"], [
          ["Frame", "One sampled moment of motion.", "Higher sample rate can preserve fast detail but is not the same as game FPS."],
          ["Keyframe", "Stored value/pose at a chosen time.", "Defines important extremes and contacts."],
          ["Timeline", "Time axis containing tracks, clips, keys, and events.", "Organizes sequence and synchronization."],
          ["Animation curve", "Value over time with tangents/interpolation.", "Controls ease, overshoot, constant steps, and acceleration."],
          ["Interpolation", "Method for values between keys.", "Linear feels even; eased curves feel accelerated/decelerated."],
          ["Pose", "Complete arrangement at a moment.", "Strong silhouettes and line of action improve readability."],
          ["Timing and spacing", "Duration and distribution of change.", "Create weight, energy, hesitation, and impact."],
          ["Looping", "End connects to start.", "Required for cycles such as idle/walk; matching contacts avoids pops."],
          ["Playback speed", "Multiplier on clip/state/controller.", "Must remain compatible with movement and event timing."]
        ])}` },
        { title: "Rigging", definition: "Rigging creates the control structure that deforms or moves a model for animation.", html: `${concepts([
          ["Skeleton", "Connected bone hierarchy representing a character or articulated object."],
          ["Bones and joints", "Bones carry transforms; joints are conceptual connection/rotation regions."],
          ["Hierarchy", "Child bones inherit parent transformations; root/pelvis choices affect motion and retargeting."],
          ["Skinning", "Binds mesh vertices to bones so the surface deforms with the skeleton."],
          ["Weight painting", "Assigns how strongly each bone influences each vertex; normalized smooth weights prevent collapsing joints."],
          ["Root bone", "Top motion reference used for world displacement, orientation, and clip alignment."],
          ["Humanoid rig", "Maps standard human bones to an Avatar, enabling retargeting and humanoid features."],
          ["Generic rig", "Preserves arbitrary bone hierarchy for creatures, machines, and non-humanoid motion."]
        ])}<p>Bad weights show as collapsing elbows, rubber joints, or distant vertices moving unexpectedly. Test extreme poses before creating many clips. Forward kinematics rotates parent-to-child; inverse kinematics solves joint rotations from an end target.</p>` },
        { title: "Unity Animation System", definition: "Unity's animation system uses clips, an Animator Controller state machine, parameters, transitions, and an Animator component to evaluate motion.", html: `${concepts([
          ["Animation window", "Creates/edits clips and keyframes for selected GameObjects."],
          ["Animator window", "Edits state machines, blend trees, transitions, layers, and parameters."],
          ["Animation Clip", "Reusable curves/poses over a duration."],
          ["Animator Controller", "Graph that selects and blends clips based on conditions."],
          ["Animation states", "Named animation states such as Idle, Locomotion, Jump, Attack, and Death."],
          ["Parameters", "Trigger for one-shot request; Bool for persistent condition; Float for continuous values; Int for discrete modes."],
          ["Transitions", "Conditions, transition duration, interruption, fixed/normalized duration, and optional exit time define state changes."],
          ["Exit time", "Allows a state to reach a normalized point before leaving; useful for non-interruptible portions, risky for responsive locomotion."]
        ])}<p>A <strong>Blend Tree</strong> blends clips from parameters such as Speed and Direction, producing continuous walk/run or 2D locomotion. Avoid a web of direct transitions between every state; use clear sub-state machines and Any State only for carefully controlled reactions.</p>` },
        { title: "Importing 3D Animations", definition: "Animation import converts authored FBX skeleton and motion data into Unity clips, rigs, avatars, and root settings.", html: `${steps([
          "Import the FBX and inspect Scale, orientation, materials, hierarchy, and animation availability.",
          "On Rig, choose Humanoid for compatible human skeletons or Generic for custom hierarchies; Apply.",
          "For Humanoid Avatar creation, choose Create From This Model or Copy From Other Avatar, open Configure, verify required bones and T-pose, then Apply.",
          "On Animation, enable Import Animation and split a long timeline into named clips with exact start/end frames.",
          "Enable Loop Time and tune Loop Pose for cycles; inspect root transform rotation/position bake options.",
          "Choose root motion ownership: Apply Root Motion lets animation drive object displacement; otherwise gameplay code drives the root.",
          "Use animation retargeting by applying a compatible Humanoid Avatar mapping on different characters; test hands, feet, proportions, and contacts."
        ])}<p>Root motion gives authored acceleration and distance but can complicate responsive controls. In-place motion gives code direct authority but requires matching animation speed to movement. Neither is automatically superior.</p>` },
        { title: "Character Animation", definition: "Character animation blends authored and procedural motion based on gameplay state and player intent.", html: `${table(["State", "Typical control", "Important transition"], [
          ["Idle", "Speed near zero", "Immediate move response, subtle loop variation."],
          ["Walk / Run", "Speed float or blend tree", "Foot speed should match world movement."],
          ["Jump", "Grounded bool plus vertical velocity/trigger", "Separate takeoff, air/fall, and landing for control."],
          ["Attack", "Trigger plus combo/state rules", "Damage event matches contact; define interruption window."],
          ["Death", "Health/state trigger", "Disable conflicting input/AI and choose final pose handling."]
        ])}<p>Animation blending cross-fades pose contribution between clips. Movement speed parameters connect input or actual velocity to animation. Using actual horizontal velocity can reflect slopes and external forces; using intended input feels immediate. Damping smooths noisy changes but excessive damping makes controls feel delayed.</p>` },
        { title: "Object and Environmental Animation", definition: "Object animation changes scene elements using clips, curves, scripts, physics, or procedural rules.", html: `${concepts([
          ["Opening doors", "Animate hinge-local rotation; align collider and interaction timing."],
          ["Rotating fans", "Continuous local rotation with stable speed; stop/start through gameplay state."],
          ["Moving platforms", "Animate or calculate a predictable path; carry passengers without jitter."],
          ["Elevators", "Use states for doors, travel, arrival, and blocked conditions."],
          ["Traps", "Anticipation, active danger, and recovery phases must match damage windows."],
          ["Collectibles", "Rotation/bobbing attracts attention; trigger remains simple and accessible."],
          ["Environment", "Wind, machinery, water, lights, and materials provide life while avoiding distracting synchronization."],
          ["Timeline", "Coordinates multiple objects, cameras, audio, and effects for authored sequences."]
        ])}` },
        { title: "Inverse Kinematics", definition: "Inverse kinematics (IK) calculates joint rotations needed for an end effector—such as a hand or foot—to reach a target.", html: `${table(["Method", "Input", "Use"], [
          ["Forward kinematics", "Animator rotates joints from parent to child.", "Authored swings, arcs, and full-body poses."],
          ["Inverse kinematics", "Target position/rotation and weights.", "Hand on weapon, foot on slope, reach button, look at target."],
          ["Look-at", "Target and body/head/eye weights.", "Character attention with clamped natural motion."],
          ["Foot placement", "Ground raycasts and IK targets.", "Reduce floating/intersection on uneven terrain."],
          ["Hand placement", "Weapon/handle targets.", "Reuse animation with different proportions/props."]
        ])}<p>IK usually corrects an authored base pose; it does not replace animation. Blend IK weights smoothly, constrain reach, and update targets in the correct animation callback such as <code>OnAnimatorIK</code> for supported setups.</p>` },
        { title: "Animation Events", definition: "An Animation Event calls a method on a GameObject at a specific clip time to synchronize selected gameplay or feedback actions.", html: `<p>Events can play footsteps at foot contact, enable an attack hit check, emit particles, release a projectile, or play a sound. The receiving method name and supported parameter must match. Keep event methods small and observable.</p>${list([
          "Footsteps: choose surface sound from a downward raycast when the foot contacts.",
          "Attack: open/close a damage window or call one hit test at the visible impact frame.",
          "Particles: emit dust on landing or a muzzle flash on fire.",
          "Sound: schedule local clip feedback tied to pose timing.",
          "Avoid making essential state recovery depend only on an event that can be skipped by interruption or blend."
        ])}<div class="mistake-note"><h3>Common mistake</h3><p>If a transition interrupts the clip before its event, critical logic may never run. State-machine logic should remain robust; use events for tightly synchronized signals with a safe fallback.</p></div>` }
      ],
      demo: { type: "animation", title: "3D Animation State Lab", description: "Play Idle, Walk, Run, and Jump; change speed and looping; inspect visible state transitions." },
      codes: [{ name: "CharacterAnimationController.cs", purpose: "Connects character movement state to an Animator using speed, grounded, jump trigger, and an animation event for footsteps.", code: String.raw`using UnityEngine;

[RequireComponent(typeof(CharacterController))]
public class CharacterAnimationController : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private float walkSpeed = 2.5f;
    [SerializeField] private float runSpeed = 5.5f;
    [SerializeField] private float turnSpeed = 12f;
    [SerializeField] private AudioSource footstepSource;
    [SerializeField] private AudioClip[] footstepClips;

    private CharacterController controller;
    private float verticalVelocity;

    private void Awake()
    {
        controller = GetComponent<CharacterController>();
    }

    private void Update()
    {
        Vector2 input = new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical"));
        input = Vector2.ClampMagnitude(input, 1f);
        bool running = Input.GetKey(KeyCode.LeftShift);
        float speed = running ? runSpeed : walkSpeed;
        Vector3 direction = new Vector3(input.x, 0f, input.y);

        if (direction.sqrMagnitude > 0.01f)
            transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(direction), turnSpeed * Time.deltaTime);

        bool grounded = controller.isGrounded;
        if (grounded && verticalVelocity < 0f) verticalVelocity = -2f;
        if (grounded && Input.GetButtonDown("Jump"))
        {
            verticalVelocity = 7f;
            animator.SetTrigger("Jump");
        }
        verticalVelocity += Physics.gravity.y * Time.deltaTime;
        Vector3 motion = direction * speed;
        motion.y = verticalVelocity;
        controller.Move(motion * Time.deltaTime);

        animator.SetFloat("Speed", direction.magnitude * (running ? 1f : 0.5f), 0.1f, Time.deltaTime);
        animator.SetBool("Grounded", grounded);
        animator.SetFloat("VerticalSpeed", verticalVelocity);
    }

    // Add an Animation Event named PlayFootstep on walk/run foot-contact frames.
    public void PlayFootstep()
    {
        if (!controller.isGrounded || footstepClips.Length == 0 || footstepSource == null) return;
        footstepSource.PlayOneShot(footstepClips[Random.Range(0, footstepClips.Length)]);
    }
}`, setup: "Create a PlayerRoot with CharacterController and this script, place the rigged character as a child with Animator, and create an Animator Controller with Locomotion blend tree and Jump state.", inspector: "Assign Animator and AudioSource/clips. Add Animator parameters Speed (Float), Grounded (Bool), VerticalSpeed (Float), Jump (Trigger). Disable Apply Root Motion for this code-driven controller.", test: "Walk, hold Shift to run, jump, and verify transitions. Add PlayFootstep events to foot-contact frames and confirm sound only while grounded.", errors: "Parameter names are case-sensitive. If motion doubles, Apply Root Motion is probably enabled. If events fail, the receiving method must be on the Animator object's hierarchy as expected and the clip event name must match." }],
      takeaways: ["Animation communicates gameplay state, timing, force, and intent.", "Rig hierarchy and skin weights determine whether motion deforms correctly.", "Animator parameters should represent meaningful game state.", "Root motion and code motion require a clear authority choice.", "Blend trees connect continuous movement values to clips.", "IK and events refine animation but need constraints and reliable state logic."],
      review: ["Differentiate timing and spacing.", "Compare Humanoid and Generic rigs.", "When should a transition use exit time?", "What causes foot sliding?", "Compare root motion with in-place motion.", "Give two IK and three Animation Event uses."],
      activity: "Import a rigged character and at least four clips. Configure Avatar and clip loops, build Idle/Walk/Run blend tree plus Jump and one Attack or Death state, connect input, add footsteps with events, and demonstrate one IK target or object animation. Submit an Animator diagram and test notes."
    }
  ].sort((a, b) => a.id - b.id);
})();
