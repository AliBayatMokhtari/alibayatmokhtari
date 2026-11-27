<script lang="ts">
  import { PUBLIC_CONTACT_MODE } from "$app/env/public";
  import { resolve } from "$app/paths";
  import SectionLabel from "./SectionLabel.svelte";

  type InquiryType =
    | "Job Opportunity"
    | "Freelance Project"
    | "Consulting"
    | "Collaboration"
    | "Other";
  let submitting = $state(false);
  let feedback = $state("");
  let feedbackKind = $state<"success" | "error" | "">("");
  let form = $state({
    name: "",
    email: "",
    company: "",
    inquiryType: "Job Opportunity" as InquiryType,
    message: "",
    website: "",
  });

  async function submitContact(event: SubmitEvent) {
    event.preventDefault();
    feedback = "";
    feedbackKind = "";
    submitting = true;

    try {
      if (PUBLIC_CONTACT_MODE === "mailto") {
        const subject = encodeURIComponent(
          `${form.inquiryType} — ${form.name}`,
        );
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "Not provided"}\n\n${form.message}`,
        );
        window.location.href = `mailto:ali.bayatmokhtari96@gmail.com?subject=${subject}&body=${body}`;
        feedback =
          "Your email app should open with your message ready to send.";
        feedbackKind = "success";
        return;
      }

      const response = await fetch(resolve("/api/contact"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.message ?? "Your message could not be sent. Please try again.",
        );

      feedback = "Thanks for reaching out. Your message is on its way.";
      feedbackKind = "success";
      form = {
        name: "",
        email: "",
        company: "",
        inquiryType: "Job Opportunity",
        message: "",
        website: "",
      };
    } catch (error) {
      feedback =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      feedbackKind = "error";
    } finally {
      submitting = false;
    }
  }
</script>

<section class="contact-section section-wrap" id="contact">
  <div class="contact-copy">
    <SectionLabel number="05" title="GET IN TOUCH" />
    <h2>Have an interesting<br />project or <em>opportunity?</em></h2>
    <p class="contact-description">
      Whether you’re exploring a hiring opportunity, looking for an engineering
      partner, or want to compare notes — I’d be glad to hear from you.
    </p>
    <a class="contact-email" href="mailto:ali.bayatmokhtari96@gmail.com">
      ali.bayatmokhtari96@gmail.com <span>↗</span>
    </a>
    <div class="social-links">
      <a
        href="https://www.linkedin.com/in/ali-bayat-mokhtari-4b38b9139/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn <span>↗</span>
      </a><a
        href="https://github.com/alibayatmokhtari"
        target="_blank"
        rel="noreferrer"
      >
        GitHub <span>↗</span>
      </a>
    </div>
  </div>
  <form class="contact-form" onsubmit={submitContact}>
    <div class="form-title">
      <span>START A CONVERSATION</span><span>INQUIRIES GO DIRECTLY TO ALI</span>
    </div>
    <div class="form-row">
      <label>
        Your name<input
          bind:value={form.name}
          name="name"
          autocomplete="name"
          placeholder="Jane Smith"
          required
          minlength="2"
          maxlength="100"
        />
      </label><label>
        Email address<input
          bind:value={form.email}
          name="email"
          type="email"
          autocomplete="email"
          placeholder="jane@company.com"
          required
          maxlength="254"
        />
      </label>
    </div>
    <div class="form-row">
      <label>
        <span class="field-label">
          Company <span class="optional">OPTIONAL</span>
        </span><input
          bind:value={form.company}
          name="company"
          autocomplete="organization"
          placeholder="Company name"
          maxlength="120"
        />
      </label><label>
        What’s this about?<select
          bind:value={form.inquiryType}
          name="inquiryType"
        >
          <option>Job Opportunity</option><option>
            Freelance Project
          </option><option>Consulting</option><option>
            Collaboration
          </option><option>Other</option>
        </select>
      </label>
    </div>
    <label>
      Your message<textarea
        bind:value={form.message}
        name="message"
        placeholder="Tell me a little about what you have in mind…"
        required
        minlength="10"
        maxlength="5000"
        rows="4"></textarea>
    </label>
    <label class="honeypot" aria-hidden="true">
      Leave this field empty<input
        bind:value={form.website}
        name="website"
        tabindex="-1"
        autocomplete="off"
      />
    </label>
    <div class="form-submit">
      <p
        class="form-feedback"
        class:success={feedbackKind === "success"}
        class:error={feedbackKind === "error"}
        aria-live="polite"
      >
        {feedback}
      </p>
      <button class="button button-primary" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
        <span aria-hidden="true">↗</span>
      </button>
    </div>
    <p class="privacy-note">
      Your details are only used to respond to this message.
    </p>
  </form>
</section>
