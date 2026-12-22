--- 
title: feedback_labels
hide_title: false
hide_table_of_contents: false
keywords:
  - feedback_labels
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the feedback_labels resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>feedback_labels</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="feedback_labels" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.feedback_labels" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_get', value: 'projects_locations_datasets_conversations_feedback_labels_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_list', value: 'projects_locations_datasets_conversations_feedback_labels_list' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_datasets_list_all_feedback_labels', value: 'projects_locations_datasets_list_all_feedback_labels' },
        { label: 'list_all_feedback_labels', value: 'list_all_feedback_labels' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_list_all_feedback_labels">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_all_feedback_labels">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Resource name of the FeedbackLabel. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/feedbackLabels/&#123;feedback_label&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the label.</td>
</tr>
<tr>
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>String label used for Topic Modeling.</td>
</tr>
<tr>
    <td><CopyableCode code="labeledResource" /></td>
    <td><code>string</code></td>
    <td>Name of the resource to be labeled. Supported resources are: * `projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;scorecard&#125;/revisions/&#123;revision&#125;/qaQuestions/&#123;question&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/issueModels/&#123;issue_model&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/generators/&#123;generator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="qaAnswerLabel" /></td>
    <td><code>object</code></td>
    <td>QaAnswer label used for Quality AI example conversations. (id: GoogleCloudContactcenterinsightsV1QaAnswerAnswerValue)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the label.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List feedback labels.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_feedback_labels_get"><CopyableCode code="projects_locations_datasets_conversations_feedback_labels_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get feedback label.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_feedback_labels_list"><CopyableCode code="projects_locations_datasets_conversations_feedback_labels_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List feedback labels.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List feedback labels.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_list_all_feedback_labels"><CopyableCode code="projects_locations_datasets_list_all_feedback_labels" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all feedback labels by project number.</td>
</tr>
<tr>
    <td><a href="#list_all_feedback_labels"><CopyableCode code="list_all_feedback_labels" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all feedback labels by project number.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feedback_label_id"><code>feedback_label_id</code></a></td>
    <td>Create feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_feedback_labels_create"><CopyableCode code="projects_locations_datasets_conversations_feedback_labels_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feedback_label_id"><code>feedback_label_id</code></a></td>
    <td>Create feedback label.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feedback_label_id"><code>feedback_label_id</code></a></td>
    <td>Create feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_feedback_labels_patch"><CopyableCode code="projects_locations_datasets_conversations_feedback_labels_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update feedback label.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete feedback label.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_feedback_labels_delete"><CopyableCode code="projects_locations_datasets_conversations_feedback_labels_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete feedback label.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-feedback_labels_id"><code>feedback_labels_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete feedback label.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-authorized_view_sets_id">
    <td><CopyableCode code="authorized_view_sets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewSetsId)</td>
</tr>
<tr id="parameter-authorized_views_id">
    <td><CopyableCode code="authorized_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewsId)</td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
</tr>
<tr id="parameter-feedback_labels_id">
    <td><CopyableCode code="feedback_labels_id" /></td>
    <td><code>string</code></td>
    <td> (wire: feedbackLabelsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-feedback_label_id">
    <td><CopyableCode code="feedback_label_id" /></td>
    <td><code>string</code></td>
    <td> (wire: feedbackLabelId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_get', value: 'projects_locations_datasets_conversations_feedback_labels_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_list', value: 'projects_locations_datasets_conversations_feedback_labels_list' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_datasets_list_all_feedback_labels', value: 'projects_locations_datasets_list_all_feedback_labels' },
        { label: 'list_all_feedback_labels', value: 'list_all_feedback_labels' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_get">

Get feedback label.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND feedback_labels_id = '{{ feedback_labels_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_list">

List feedback labels.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_get">

Get feedback label.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND feedback_labels_id = '{{ feedback_labels_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Get feedback label.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND feedback_labels_id = '{{ feedback_labels_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_list">

List feedback labels.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

List feedback labels.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_list_all_feedback_labels">

List all feedback labels by project number.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list_all_feedback_labels">

List all feedback labels by project number.

```sql
SELECT
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_create', value: 'projects_locations_datasets_conversations_feedback_labels_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_create">

Create feedback label.

```sql
INSERT INTO google.contactcenterinsights.feedback_labels (
data__label,
data__labeledResource,
data__name,
data__qaAnswerLabel,
locations_id,
authorized_view_sets_id,
authorized_views_id,
conversations_id,
projectsId,
feedback_label_id
)
SELECT 
'{{ label }}',
'{{ labeledResource }}',
'{{ name }}',
'{{ qaAnswerLabel }}',
'{{ locations_id }}',
'{{ authorized_view_sets_id }}',
'{{ authorized_views_id }}',
'{{ conversations_id }}',
'{{ projectsId }}',
'{{ feedback_label_id }}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_create">

Create feedback label.

```sql
INSERT INTO google.contactcenterinsights.feedback_labels (
data__label,
data__labeledResource,
data__name,
data__qaAnswerLabel,
locations_id,
datasets_id,
conversations_id,
projectsId,
feedback_label_id
)
SELECT 
'{{ label }}',
'{{ labeledResource }}',
'{{ name }}',
'{{ qaAnswerLabel }}',
'{{ locations_id }}',
'{{ datasets_id }}',
'{{ conversations_id }}',
'{{ projectsId }}',
'{{ feedback_label_id }}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
;
```
</TabItem>
<TabItem value="create">

Create feedback label.

```sql
INSERT INTO google.contactcenterinsights.feedback_labels (
data__label,
data__labeledResource,
data__name,
data__qaAnswerLabel,
locations_id,
conversations_id,
projectsId,
feedback_label_id
)
SELECT 
'{{ label }}',
'{{ labeledResource }}',
'{{ name }}',
'{{ qaAnswerLabel }}',
'{{ locations_id }}',
'{{ conversations_id }}',
'{{ projectsId }}',
'{{ feedback_label_id }}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: feedback_labels
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the feedback_labels resource.
    - name: authorized_view_sets_id
      value: "{{ authorized_view_sets_id }}"
      description: Required parameter for the feedback_labels resource.
    - name: authorized_views_id
      value: "{{ authorized_views_id }}"
      description: Required parameter for the feedback_labels resource.
    - name: conversations_id
      value: "{{ conversations_id }}"
      description: Required parameter for the feedback_labels resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the feedback_labels resource.
    - name: datasets_id
      value: "{{ datasets_id }}"
      description: Required parameter for the feedback_labels resource.
    - name: label
      value: "{{ label }}"
      description: |
        String label used for Topic Modeling.
    - name: labeledResource
      value: "{{ labeledResource }}"
      description: |
        Name of the resource to be labeled. Supported resources are: * \`projects/{project}/locations/{location}/qaScorecards/{scorecard}/revisions/{revision}/qaQuestions/{question}\` * \`projects/{project}/locations/{location}/issueModels/{issue_model}\` * \`projects/{project}/locations/{location}/generators/{generator_id}\`
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Resource name of the FeedbackLabel. Format: projects/{project}/locations/{location}/conversations/{conversation}/feedbackLabels/{feedback_label}
    - name: qaAnswerLabel
      description: |
        QaAnswer label used for Quality AI example conversations.
      value:
        boolValue: {{ boolValue }}
        key: "{{ key }}"
        naValue: {{ naValue }}
        normalizedScore: {{ normalizedScore }}
        numValue: {{ numValue }}
        potentialScore: {{ potentialScore }}
        score: {{ score }}
        skipValue: {{ skipValue }}
        strValue: "{{ strValue }}"
    - name: feedback_label_id
      value: "{{ feedback_label_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_patch', value: 'projects_locations_datasets_conversations_feedback_labels_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_patch">

Update feedback label.

```sql
UPDATE google.contactcenterinsights.feedback_labels
SET 
data__label = '{{ label }}',
data__labeledResource = '{{ labeledResource }}',
data__name = '{{ name }}',
data__qaAnswerLabel = '{{ qaAnswerLabel }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_patch">

Update feedback label.

```sql
UPDATE google.contactcenterinsights.feedback_labels
SET 
data__label = '{{ label }}',
data__labeledResource = '{{ labeledResource }}',
data__name = '{{ name }}',
data__qaAnswerLabel = '{{ qaAnswerLabel }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime;
```
</TabItem>
<TabItem value="patch">

Update feedback label.

```sql
UPDATE google.contactcenterinsights.feedback_labels
SET 
data__label = '{{ label }}',
data__labeledResource = '{{ labeledResource }}',
data__name = '{{ name }}',
data__qaAnswerLabel = '{{ qaAnswerLabel }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
label,
labeledResource,
qaAnswerLabel,
satisfiesPzi,
satisfiesPzs,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete' },
        { label: 'projects_locations_datasets_conversations_feedback_labels_delete', value: 'projects_locations_datasets_conversations_feedback_labels_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_feedback_labels_delete">

Delete feedback label.

```sql
DELETE FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_feedback_labels_delete">

Delete feedback label.

```sql
DELETE FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete">

Delete feedback label.

```sql
DELETE FROM google.contactcenterinsights.feedback_labels
WHERE locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND feedback_labels_id = '{{ feedback_labels_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
