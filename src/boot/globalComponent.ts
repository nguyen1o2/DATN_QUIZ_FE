import { boot } from "quasar/wrappers";
import Nodata from "src/components/common/Nodata.vue";
import BaseDialogForm from "src/components/teacher/common/BaseDialogForm.vue";
import StTeamInput from "components/STControl/StTeamInput.vue";
import StTeamTable from "components/STControl/StTeamTable.vue";
import StTeamChip from "components/STControl/StTeamChip.vue";
import StTeamButton from "components/STControl/StTeamButton.vue";
import StTeamSelect from "components/STControl/StTeamSelect.vue";
import StTeamBox from "components/STControl/StTeamBox.vue";
import StTeamCheckbox from "components/STControl/StTeamCheckbox.vue";
import StTeamRadio from "components/STControl/StTeamRadio.vue";
import StTeamDelete from "components/STControl/StTeamDelete.vue";
import StTeamMessage from "components/STControl/StTeamMessage.vue";

// "async" is optional;
// more info on params: https://quasar.dev/quasar-cli/boot-files
export default boot(({ Vue }) => {
  Vue.component("nodata", Nodata);
  Vue.component("base-dialog-form", BaseDialogForm);
  Vue.component("st-team-input", StTeamInput);
  Vue.component("st-team-table", StTeamTable);
  Vue.component("st-team-chip", StTeamChip);
  Vue.component("st-team-button", StTeamButton);
  Vue.component("st-team-select", StTeamSelect);
  Vue.component("st-team-box", StTeamBox);
  Vue.component("st-team-radio", StTeamRadio);
  Vue.component("st-team-checkbox", StTeamCheckbox);
  Vue.component("st-team-delete", StTeamDelete);
  Vue.component("st-team-message", StTeamMessage);
});
