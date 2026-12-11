import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { profile, socials } from "../../data/portfolio";
import { submitContact, resetContact } from "../../store/terminalSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { CommandPrompt } from "../primitives";

const initialForm = { name: "", email: "", message: "" };

export function ContactSection({ onCommand }: { onCommand: (command: string) => void }) {
  const dispatch = useAppDispatch();
  const { contactStatus, contactResponse } = useAppSelector((state) => state.terminal);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const update = (field: keyof typeof initialForm, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const submit = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("All fields are required before submitting.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    void dispatch(submitContact(form));
  };
  const clear = () => {
    setForm(initialForm);
    setError("");
    dispatch(resetContact());
  };

  return (
    <section id="contact" className="portfolio-section contact-section">
      <Typography className="section-title">Contact & Socials <span className="section-count">[04]</span></Typography>
      <CommandPrompt command="curl -X POST portfolio.sh/contact" onClick={() => onCommand("help")} muted />
      <Box className="contact-grid">
        <Box component="form" className="contact-form" onSubmit={(event) => { event.preventDefault(); submit(); }}>
          {(["name", "email", "message"] as const).map((field) => (
            <label className="field-row" key={field}>
              <span>{field}:</span>
              <TextField
                value={form[field]}
                onChange={(event) => update(field, event.target.value)}
                placeholder={`Enter your ${field}_`}
                type={field === "email" ? "email" : "text"}
                multiline={field === "message"}
                minRows={field === "message" ? 2 : undefined}
                inputProps={{ "aria-label": field, maxLength: field === "message" ? 1000 : 120 }}
              />
            </label>
          ))}
          {error && <Typography className="form-feedback form-feedback--error" role="alert">{error}</Typography>}
          {contactResponse && <Typography className={`form-feedback ${contactStatus === "success" ? "form-feedback--success" : "form-feedback--error"}`} role="status">{contactResponse}</Typography>}
          <Box className="form-actions">
            <Button className="cli-button cli-button--green" type="submit" disabled={contactStatus === "sending"}><span>➜</span> {contactStatus === "sending" ? "sending..." : "submit_message"}</Button>
            <Button className="cli-button" type="button" onClick={clear}><span>➜</span> clear_form</Button>
          </Box>
        </Box>
        <Box className="social-list">
          {socials.map((social) => <a key={social.label} href={social.href} target={social.href.startsWith("https:") ? "_blank" : undefined} rel={social.href.startsWith("https:") ? "noreferrer" : undefined}><span>➜</span> {social.label}</a>)}
          <Typography className="availability"><i /> Based in {profile.location}</Typography>
        </Box>
      </Box>
    </section>
  );
}
