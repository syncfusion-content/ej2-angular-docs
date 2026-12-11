import { RibbonModule } from '@syncfusion/ej2-angular-ribbon'

import { Component } from "@angular/core";
import { RibbonButtonSettingsModel, RibbonSplitButtonSettingsModel, RibbonTooltipModel, RibbonOverflowPriority } from '@syncfusion/ej2-angular-ribbon';
import { ItemModel } from '@syncfusion/ej2-angular-splitbuttons';
@Component({
imports: [ RibbonModule],
standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  public critical: RibbonOverflowPriority = RibbonOverflowPriority.Critical;
  public high: RibbonOverflowPriority = RibbonOverflowPriority.High;
  public medium: RibbonOverflowPriority = RibbonOverflowPriority.Medium;
  public low: RibbonOverflowPriority = RibbonOverflowPriority.Low;
  public overflowFirst: RibbonOverflowPriority = RibbonOverflowPriority.OverflowFirst;

  public pasteOptions: ItemModel[] = [{ text: "Keep Source Formatting" }, { text: "Merge Formatting" }, { text: "Keep Text Only" }];

  public undoButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-undo", content: "Undo" };
  public redoButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-redo", content: "Redo" };
  public pasteButton: RibbonSplitButtonSettingsModel = { iconCss: "e-icons e-paste", content: "Paste", items: this.pasteOptions };
  public cutButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-cut", content: "Cut" };
  public copyButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-copy", content: "Copy" };
  public boldButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-bold", content: "Bold" };
  public italicButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-italic", content: "Italic" };
  public underlineButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-underline", content: "Underline" };
  public decreaseIndentButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-decrease-indent", content: "Decrease Indent" };
  public increaseIndentButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-increase-indent", content: "Increase Indent" };
  public paragraphButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-paragraph", content: "Paragraph" };
  public alignLeftButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-align-left", content: "Align Left" };
  public alignCenterButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-align-center", content: "Align Center" };
  public readModeButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-reading-view", content: "Read Mode" };
  public printLayoutButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-print", content: "Print Layout" };
  public zoomInButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-zoom-in", content: "Zoom In" };
  public zoomOutButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-zoom-out", content: "Zoom Out" };
  public findButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-search", content: "Find" };
  public replaceButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-replace", content: "Replace" };
  public selectButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-mouse-pointer", content: "Select" };
  public tableButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-table", content: "Table" };
  public newCommentButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-comment-add", content: "New Comment" };
  public linkButton: RibbonButtonSettingsModel = { iconCss: "e-icons e-link", content: "Link" };

  public undoTip: RibbonTooltipModel = { title: "Undo", content: "overflowPriority: Critical" };
  public redoTip: RibbonTooltipModel = { title: "Redo", content: "overflowPriority: High" };
  public pasteTip: RibbonTooltipModel = { title: "Paste", content: "overflowPriority: High" };
  public cutTip: RibbonTooltipModel = { title: "Cut", content: "overflowPriority: Low" };
  public copyTip: RibbonTooltipModel = { title: "Copy", content: "overflowPriority: OverflowFirst" };
  public boldTip: RibbonTooltipModel = { title: "Bold", content: "overflowPriority: Critical" };
  public italicTip: RibbonTooltipModel = { title: "Italic", content: "overflowPriority: Critical" };
  public underlineTip: RibbonTooltipModel = { title: "Underline", content: "overflowPriority: Medium" };
  public decreaseIndentTip: RibbonTooltipModel = { title: "Decrease Indent", content: "overflowPriority: Low" };
  public increaseIndentTip: RibbonTooltipModel = { title: "Increase Indent", content: "overflowPriority: OverflowFirst" };
  public paragraphTip: RibbonTooltipModel = { title: "Paragraph", content: "overflowPriority: Medium" };
  public alignLeftTip: RibbonTooltipModel = { title: "Align Left", content: "overflowPriority: High" };
  public alignCenterTip: RibbonTooltipModel = { title: "Align Center", content: "overflowPriority: Critical" };
  public readModeTip: RibbonTooltipModel = { title: "Read Mode", content: "overflowPriority: Low" };
  public printLayoutTip: RibbonTooltipModel = { title: "Print Layout", content: "overflowPriority: Medium" };
  public zoomInTip: RibbonTooltipModel = { title: "Zoom In", content: "overflowPriority: High" };
  public zoomOutTip: RibbonTooltipModel = { title: "Zoom Out", content: "overflowPriority: Critical" };
  public findTip: RibbonTooltipModel = { title: "Find", content: "overflowPriority: High" };
  public replaceTip: RibbonTooltipModel = { title: "Replace", content: "overflowPriority: Medium" };
  public selectTip: RibbonTooltipModel = { title: "Select", content: "overflowPriority: Low" };
  public tableTip: RibbonTooltipModel = { title: "Table", content: "overflowPriority: OverflowFirst" };
  public newCommentTip: RibbonTooltipModel = { title: "New Comment", content: "overflowPriority: Critical" };
  public linkTip: RibbonTooltipModel = { title: "Link", content: "overflowPriority: Medium" };
}
