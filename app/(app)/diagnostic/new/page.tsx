"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, XCircle, Info } from "lucide-react";
import { UploadBox } from "@/features/diagnostics/upload-box";
import { setPendingDiagnostic } from "@/lib/pending-diagnostic";
import { getProfile } from "@/services/profile";

const patientSchema = z.object({
  full_name: z.string().min(2, "Patient name is required"),
  age: z.number().min(1).max(120),
  gender: z.string().min(1, "Gender is required"),
  phone_number: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  tobacco_habit: z.boolean(),
  alcohol_habit: z.boolean(),
  clinical_notes: z.string().optional(),
});

type PatientValues = z.infer<typeof patientSchema>;

function PhotoGuide() {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 rounded-xl border border-[#d9e5eb] bg-[#ffffff] p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0099b3]" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#062364]">How to take the right photo</p>
          <p className="text-sm text-[#58718c]">
            For accurate AI analysis, the image must show <span className="text-[#062364] font-medium">only the inside of the mouth</span> — tongue, gums, inner cheeks, palate, or the affected oral area. Photos that include the full face add noise and reduce diagnostic accuracy.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {/* Correct example */}
        <div className="rounded-xl border border-[#cce9ee] bg-[#f3fafb] p-4">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#0099b3]" />
            <span className="text-sm font-medium text-[#0099b3]">Correct</span>
          </div>
          <div className="overflow-hidden rounded-lg bg-[#ffffff]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/guide-correct.jpg" alt="Correct: close-up of oral cavity" className="h-36 w-full object-cover" />
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-[#58718c]">
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#0099b3]">✓</span> Close-up of the oral cavity</li>
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#0099b3]">✓</span> Only mouth interior visible</li>
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#0099b3]">✓</span> Good lighting, area of concern in focus</li>
          </ul>
        </div>

        {/* Incorrect example */}
        <div className="rounded-xl border border-[#f4d9d9] bg-[#fdf2f2] p-4">
          <div className="mb-3 flex items-center gap-2">
            <XCircle className="h-5 w-5 text-[#e05555]" />
            <span className="text-sm font-medium text-[#e05555]">Incorrect</span>
          </div>
          <div className="overflow-hidden rounded-lg bg-[#ffffff]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/guide-incorrect.jpg" alt="Incorrect: full face visible" className="h-36 w-full object-cover" />
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-[#58718c]">
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#e05555]">✗</span> Full face visible — adds noise</li>
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#e05555]">✗</span> Mouth too small in the frame</li>
            <li className="flex items-start gap-1.5"><span className="mt-px text-[#e05555]">✗</span> AI cannot isolate the oral area</li>
          </ul>
        </div>
      </div>

      <div className="rounded-lg bg-[#f2f8fa] px-4 py-3">
        <p className="text-xs text-[#58718c]">
          <span className="font-medium text-[#36516d]">Tip:</span> Use a phone camera with flash on. Pull back the lips/cheek and photograph the specific area of concern from about 10–15 cm away. Ensure the image is sharp and well-lit.
        </p>
      </div>
    </div>
  );
}

export default function NewDiagnosticPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();
  const profileQuery = useQuery({ queryKey: ["profile"], queryFn: getProfile });

  const form = useForm<PatientValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      full_name: "",
      age: 30,
      gender: "",
      phone_number: "",
      email: "",
      tobacco_habit: false,
      alcohol_habit: false,
      clinical_notes: "",
    },
  });

  useEffect(() => {
    if (profileQuery.data) {
      form.reset({
        full_name: profileQuery.data.full_name || "",
        age: profileQuery.data.age || 30,
        gender: profileQuery.data.gender || "",
        phone_number: profileQuery.data.phone_number || "",
        email: profileQuery.data.email || "",
        tobacco_habit: !!profileQuery.data.tobacco_habit,
        alcohol_habit: !!profileQuery.data.alcohol_habit,
        clinical_notes: profileQuery.data.clinical_notes || "",
      });
    }
  }, [profileQuery.data, form]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-[#062364]">New Diagnostic</h1>
        <p className="mt-1 text-[#36516d]">
          Step {step} of 2 — {step === 1 ? "Patient Information" : "Upload Oral Image"}
        </p>
      </div>

      <div className="flex gap-2">
        <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-[#0099b3]" : "bg-[#d9e5eb]"}`} />
        <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-[#0099b3]" : "bg-[#d9e5eb]"}`} />
      </div>

      {step === 1 ? (
        <form
          onSubmit={form.handleSubmit(() => setStep(2))}
          className="space-y-4 rounded-2xl border border-[#d9e5eb] bg-[#ffffff] p-6 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="full_name">Patient Name</Label>
              <Input id="full_name" {...form.register("full_name")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                {...form.register("age", { valueAsNumber: true })}
              />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select
                value={form.watch("gender")}
                onValueChange={(v) =>
                  form.setValue("gender", v ?? "", { shouldValidate: true })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone</Label>
              <Input id="phone_number" {...form.register("phone_number")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...form.register("email")} />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Checkbox
                id="tobacco"
                checked={form.watch("tobacco_habit")}
                onCheckedChange={(v) => form.setValue("tobacco_habit", v === true)}
              />
              <Label htmlFor="tobacco" className="font-normal">
                Tobacco Habit
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="alcohol"
                checked={form.watch("alcohol_habit")}
                onCheckedChange={(v) => form.setValue("alcohol_habit", v === true)}
              />
              <Label htmlFor="alcohol" className="font-normal">
                Alcohol Habit
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="clinical_notes">Clinical Notes</Label>
            <Textarea id="clinical_notes" rows={4} {...form.register("clinical_notes")} />
          </div>

          <Button type="submit" className="bg-[#0099b3] text-[#ffffff] hover:bg-[#007d96]">
            Next
          </Button>
        </form>
      ) : (
        <div className="space-y-6 rounded-2xl border border-[#d9e5eb] bg-[#ffffff] p-6 shadow-sm">
          <PhotoGuide />
          <UploadBox file={file} onChange={setFile} />
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep(1)} className="border-[#d9e5eb] text-[#36516d] hover:bg-[#f2f8fa] hover:text-[#062364]">
              Back
            </Button>
            <Button
              type="button"
              className="bg-[#0099b3] text-[#ffffff] hover:bg-[#007d96]"
              onClick={() => {
                if (!file) {
                  toast.error("Please upload an oral image");
                  return;
                }
                const values = form.getValues();
                setPendingDiagnostic(file, {
                  patient: values,
                  notes: values.clinical_notes || "",
                });
                router.push("/diagnostic/processing");
              }}
            >
              Analyze Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
