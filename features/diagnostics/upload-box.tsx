"use client";

import { useCallback, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  file: File | null;
  onChange: (file: File | null) => void;
};

export function UploadBox({ file, onChange }: Props) {
  const [dragging, setDragging] = useState(false);
  const preview = file ? URL.createObjectURL(file) : null;

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files?.[0];
      if (dropped && dropped.type.startsWith("image/")) {
        onChange(dropped);
      }
    },
    [onChange],
  );

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d9e5eb] bg-[#ffffff] px-6 py-10 text-center transition",
          dragging && "border-[#0099b3] bg-[#0099b3]/5",
        )}
      >
        <ImagePlus className="mb-3 h-10 w-10 text-[#0099b3]" />
        <p className="font-medium text-[#062364]">Drag & drop an oral image</p>
        <p className="mt-1 text-sm text-[#58718c]">PNG or JPG up to 10MB</p>
        <label className="mt-4 cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const selected = e.target.files?.[0] || null;
              onChange(selected);
            }}
          />
          <span className="inline-flex h-8 items-center justify-center gap-2 rounded-lg border border-[#d9e5eb] bg-[#f2f8fa] px-2.5 text-sm font-medium text-[#36516d] hover:bg-[#d9e5eb] hover:text-[#062364] transition-colors">
            <Upload className="h-4 w-4" />
            Browse File
          </span>
        </label>
      </div>

      {preview && file && (
        <div className="relative overflow-hidden rounded-2xl border border-[#d9e5eb] bg-[#ffffff]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Oral image preview" className="max-h-80 w-full object-contain" />
          <div className="flex items-center justify-between border-t border-[#d9e5eb] px-4 py-3">
            <p className="truncate text-sm text-[#36516d]">{file.name}</p>
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)} className="text-[#36516d] hover:text-[#062364] hover:bg-[#f2f8fa]">
              <Trash2 className="mr-1 h-4 w-4" />
              Remove
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
