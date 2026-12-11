/**
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { genkit } from 'genkit';
import { enableFirebaseTelemetry } from '@genkit-ai/firebase';
import { vertexAI } from '@genkit-ai/google-genai';

// Your web app's Firebase configuration
const firebaseConfig = {
  // ...
  projectId: 'REPLACE_WITH_YOUR_PROJECT_ID',
  // ...
};

export const getProjectId = () => firebaseConfig.projectId;

enableFirebaseTelemetry({ projectId: getProjectId() });

export const ai = genkit({
  plugins: [
    // Connects to the Gemini platform API (the plugin retains the `vertexAI`
    // name for backward compatibility).
    vertexAI({
      projectId: getProjectId(),
      location: 'global',
    }),
  ],
});

// Pre-register Gemini 4 models so they appear in the Genkit Developer UI on startup.
void ai.registry.lookupAction('/model/vertexai/gemini-4-hydrogen');
void ai.registry.lookupAction('/model/vertexai/gemini-4-neon');
