import Vue from "vue";
import StTeamMessage from "components/STControl/StTeamMessage.vue";

export const handleMessage = (message: string, title = "Thông báo") => {
  if (message && message.length) {
    let show = true;
    const app = document.getElementById("q-app");
    const content = document.createElement("div");
    content.setAttribute("id", "st-team-message");
    app?.appendChild(content);
    // eslint-disable-next-line
    new Vue({
      el: "#st-team-message",
      props: ["show"],
      render(h) {
        // eslint-disable-next-line
        const self = this;
        return h(StTeamMessage, {
          props: {
            message: message,
            title: title,
            show: show,
            isShowAccept: false
          },
          on: {
            input: function(event: boolean) {
              show = event;
              self.$forceUpdate();
              self.$emit("input", false);
            }
          }
        });
      }
    });
  }
};
