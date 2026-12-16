import * as luma from './presets/luma/questionnaire'
import * as lyra from './presets/lyra/questionnaire'
import * as maia from './presets/maia/questionnaire'
import * as mira from './presets/mira/questionnaire'
import * as nova from './presets/nova/questionnaire'
import * as rhea from './presets/rhea/questionnaire'
import * as sera from './presets/sera/questionnaire'
import * as vega from './presets/vega/questionnaire'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle } = preset
