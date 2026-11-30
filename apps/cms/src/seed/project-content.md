## Portfolio

Content
    - Brief:
        - Context:
            This portfolio is a personal platform for presenting engineering projects, technical interests, and professional background.
            " "
            Rather than treating the website as a static collection of project cards, the project is being developed around a more structured approach to presenting individual pieces of work.
            " "
            The frontend is built with TanStack Start, while Payload CMS provides a headless content management layer. My first monorepo and it build with pnpm workspace and I love it.
        - Goals:
            - Build a professional platform to present personal projects and engineering experience.
            - Create a reusable project-detail experience rather than relying exclusively on short project descriptions.
            - Separate content management from frontend presentation.
            - Establish a maintainable foundation for adding and updating portfolio content.
            - Explore a modern full-stack TypeScript application architecture.
        - Constraints:
            - The project is independently developed, without an external client or product team.
            - The content model needs to accommodate different kinds of projects without forcing every case study into identical narratives.
            - The frontend and CMS need to remain separate applications within the monorepo.
            - The showcase experience is still being developed, so some content and media are not yet available.
            - No user research, performance metrics, or business outcomes have been established for this case study.
        - Role:
            Self-directed developer responsible for the architecture, frontend implementation, CMS integration, interface development, and ongoing maintenance of the portfolio.
    - Detail:
        [1]:
            Title: Choosing Payload CMS
            Content:
                I wanted a better way to manage the content of my portfolio without having to modify application source code every time I needed to update a project, its descriptions, technologies, or media.
                " "
                Rather than building a content management system myself or adopting a predefined portfolio solution, I wanted something that gave me control over how content is structured and managed.
                " "
                That's where **Payload CMS** came in.
                " "
                Payload is fully open source and provides an extensible foundation that I can shape around my own requirements. I can define collections, fields, relationships, access rules, and custom functionality instead of adapting my content to a rigid predefined model.
                " "
                Another important consideration was its TypeScript ecosystem. Payload fits naturally into the technologies I'm already using, making integration with the rest of my application more straightforward.
                " "
                My goal wasn't simply to add a CMS. It was to establish a content management layer that could grow alongside the portfolio without sacrificing control over the underlying implementation.
        [2]:
            Title: Building a workspace around the application
            Content:
                As the portfolio started growing beyond a single frontend application, I wanted a project structure that could accommodate multiple applications and shared code without turning the repository into a collection of unrelated projects.
                " "
                I decided to use a **pnpm workspace** to organize the repository.
                " "
                The workspace separates the main applications into `apps/web` and `apps/cms`, while reusable code and shared configuration live under `packages/`.
                " "
                This separation gives each application ownership over its dependencies and responsibilities while allowing both applications to reuse shared packages where appropriate.
                " "
                I also wanted to avoid introducing unnecessary abstractions. Shared packages should exist when there's a genuine need for reuse, not simply because something could theoretically be shared.
                " "
                The result is a workspace where the frontend and CMS can evolve independently while remaining part of the same development environment.
        [3]:
            Title: Connecting the CMS to the frontend
            Content:
                Having a CMS is only part of the solution. The content still needs to reach the frontend in a form that can be consumed and rendered by the application.
                " "
                For this, I use Payload's SDK to communicate with the CMS API from my TanStack Start application.
                " "
                I keep the CMS integration in a dedicated module and organize showcase data access around server functions and TanStack Query. This gives the frontend a consistent way to retrieve project data while keeping the data-fetching logic separate from the presentation layer.
                " "
                One important part of this integration is handling rich-text content.
                " "
                Payload uses Lexical to store rich-text fields as structured editor state rather than ordinary HTML. On the frontend, I use Payload's React rich-text renderer to convert that structured data into React elements.
                " "
                This means I can manage formatted content through the CMS while keeping the frontend responsible for how that content is presented.
                " "
                I also integrated Payload Live Preview so changes made in the CMS can be reflected while editing, making the content workflow more convenient.
        [4]:
            Title: Designing for extensibility
            Content:
                I didn't want the portfolio to become difficult to maintain as new content types and features were introduced.
                " "
                That's why I approached the implementation with extensibility in mind, particularly around the boundaries between the frontend, CMS, and shared packages.
                " "
                The CMS owns content definitions and content management. The frontend owns the public experience and presentation. Shared packages provide common types, UI components, and configuration where reuse makes sense.
                " "
                I also use generated Payload types to keep the frontend aligned with the CMS schema. This reduces the need to manually maintain duplicate content interfaces across applications.
                " "
                Rather than trying to anticipate every possible future requirement, I prefer building a straightforward foundation that can be extended when a real need appears.
                " "
                The intention is to keep the portfolio adaptable without introducing complexity that the project doesn't currently need.

## Highcal Epk

Content
    - Brief:
        - Context:
            Highcall is a DJ based in Blitar, Indonesia, with a musical identity built around R&B, Hip-Hop, Amapiano, Afro, and Breakbeat.
            " "
            The goal of this project was to create a dedicated online presence where people could discover the artist, understand his musical direction, explore performance photography, and find a direct way to get in touch for bookings.
            " "
            Rather than building a conventional artist landing page, I wanted the website to communicate the atmosphere and energy associated with his performances through its visual identity and interactions.
        - Goals:
            - Establish a recognizable digital identity for Highcall.
            - Present the artist's profile and musical direction.
            - Showcase performance photography organized by venue.
            - Make booking and contact channels easy to find.
            - Allow content and media to be managed through a dedicated CMS.
            - Create an engaging visual experience without relying on a generic template.
        - Constraints:
            The website needed to balance expressive visuals with practical usability. Animation and visual effects should support the experience rather than make navigation difficult.
            " "
            Content management also needed to be straightforward. Performance images, gallery entries, and navigation content should be manageable without repeatedly modifying the application source code.
        - Role:
            I handled the website's engineering and implementation, including the frontend architecture, visual interactions, Payload CMS integration, media management, and supporting infrastructure.
    - Detail:
        [1]:
            Title: Building a content management foundation with Payload
            Content:
                I wanted the website's content to be manageable independently from its application code. Artist information, navigation, and performance galleries are content that can change over time, so keeping everything hardcoded would make ordinary updates unnecessarily dependent on development work.
                " "
                I chose Payload CMS as the content management foundation.
                " "
                One of the reasons Payload made sense for this project was its flexibility. Instead of adapting the website to a predefined content model, I could define collections around the actual needs of the artist's website.
                " "
                The CMS is configured with separate collections for users, media, images, videos, documents, and galleries. I also introduced a Header global to manage the website's logo and navigation items.
                " "
                This separation gives different types of content their own responsibilities. For example, a gallery represents a performance location and references multiple image records, while the image collection owns the uploaded image and its metadata.
                " "
                I also configured access control so public-facing content can be read without exposing content-management operations to everyone. Editing operations are restricted through reusable access functions.
                " "
                The result is a CMS structure that reflects the website's actual content rather than a generic page-builder model.
        [2]:
            Title: Organizing media around performance galleries
            Content:
                Performance photography is an important part of an artist's online presence. I wanted visitors to explore images based on where the performances took place instead of presenting everything as one unorganized collection.
                " "
                I modeled this relationship using two separate collections: images and galleries.
                " "
                The image collection manages uploaded photographs and their metadata, including required alternative text and optional captions. It also generates a dedicated photocard image size for consistent image presentation.
                " "
                The gallery collection represents a venue or performance location. Each gallery has a title and a relationship to multiple image records.
                " "
                On the frontend, I retrieve gallery data through Payload's Local API and pass the populated records to the gallery component. The component maintains the currently selected location and displays the associated photographs through an Embla carousel.
                " "
                I also added wheel-gesture support so visitors can interact with the carousel using natural scrolling input.
                " "
                This approach separates media storage from the way media is presented. The same image records can be reused without making each gallery responsible for managing duplicated files.
        [3]:
            Title: Creating a visual identity through interaction
            Content:
                I wanted the website to feel closer to an artist's visual identity than a conventional business landing page.
                " "
                The visual direction revolves around bold typography, dark surfaces, strong contrast, and energetic messaging. The hero introduces the Highcall identity alongside the location and booking availability, while the profile section communicates the artist's musical direction.
                " "
                I used GSAP to introduce motion throughout the experience. Scroll-triggered reveals, staggered text animations, and SplitText help establish the visual rhythm of each section.
                " "
                The hero also uses animated marquee elements to create movement in the background without taking attention away from the main identity.
                " "
                For interactive elements, I added subtle hover responses to selected text and contact links. These interactions provide feedback without turning every element into an unnecessarily complex animation.
                " "
                I kept the page organized into distinct sections: Hero, Profile, Contact, and Gallery. Each section has a clear purpose, allowing the visual experience to remain expressive while keeping the information easy to discover.
        [4]:
            Title: Building the supporting infrastructure
            Content:
                The project uses Payload as more than an admin interface. Its supporting infrastructure is configured to handle persistent content, media uploads, and transactional email integration.
                " "
                For persistence, I configured Payload with its PostgreSQL adapter and a dedicated migration directory.
                " "
                For uploaded assets, I integrated the S3 storage adapter. Images, videos, and documents have separate storage prefixes, making the media organization easier to maintain. The storage configuration also provides custom file URL generation for the public-facing application.
                " "
                I configured Resend as the email adapter, keeping email delivery behind Payload's configured adapter rather than coupling it directly to individual frontend components.
                " "
                The application itself runs on Next.js, with Payload integrated into the same application. This keeps the CMS and public-facing website within one codebase while maintaining distinct responsibilities between the frontend and content-management layers.
                " "
                These choices provide a foundation for managing the website's content and media as the project evolves.
